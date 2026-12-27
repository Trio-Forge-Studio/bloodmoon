--!strict
-- The connection with the program: finds it, connects, goes on where it was, and has each change applied, one at a time.
local apply = require("./apply")
local line = require("./line")
local memory = require("./memory")
local packet = require("./packet")
local plan = require("./plan")
local search = require("./search")
local types = require("./types")

type Studio = types.Studio
type Held = types.Held
type Project = types.Project

export type Question = { project: string, added: number, changed: number, removed: number, foreign: { string }, foreign_count: number }

-- What the window shows.
export type State = {
	status: "looking" | "choosing" | "reading" | "asking" | "connected" | "off",
	project: Project?,
	choices: { Project },
	question: Question?,
	last: { what: string, when: string }?,
	-- What could not be done, by node, in the order it came.
	failed: { types.Failure },
	-- What is wrong with the connection.
	trouble: string?,
	-- What is worth knowing, but stops nothing.
	note: string?,
}

export type Link = {
	state: State,
	run: () -> (),
	stop: () -> (),
	connect: () -> (),
	disconnect: () -> (),
	answer: (yes: boolean) -> (),
	choose: (project: Project) -> (),
}

local link = {}

local BETWEEN_SEARCHES = 2
-- What the steps for undo are called.
local STEP_NAME = "Bloodmoon"
-- How long Studio may stand still in one piece.
local STEP = 0.03
-- How many failures are told of one change.
local MOST_FAILURES = 100

-- `version` is that of the program this plugin came with. `show` is called after each change of the state.
function link.make(studio: Studio, version: string, show: () -> ()): Link
	local known = memory.make(studio)
	local place = studio.place_id()
	local state: State = { status = "looking", choices = {}, failed = {} } :: any
	local held: Held? = nil
	-- The program does not know any more what came after what is held.
	local is_stale = false
	-- The person has disconnected, and may have changed anything since.
	local was_left = false
	local is_stopped = false
	local answer: boolean? = nil
	local picked: string? = nil
	-- The connection there is, or nil.
	local current: { close: (why: string?) -> () }? = nil

	local function set(status: any)
		state.status = status
		show()
	end

	local function pacer(): () -> ()
		local since = studio.clock()
		return function()
			if studio.clock() - since > STEP then
				studio.wait(0)
				since = studio.clock()
			end
		end
	end

	-- The one to connect to, or nil when the person has to say.
	local function pick(found: { Project }): Project?
		if #found == 1 then
			return found[1]
		end
		local last: Project?, count = nil, 0
		for _, project in found do
			if project.session == picked then
				return project
			elseif project.name == known.last() then
				last = project
				count += 1
			end
		end
		return if count == 1 then last else nil
	end

	-- Whether the place may be changed now. In a playtest it waits.
	local function await_edit()
		while not studio.is_edit() and not is_stopped do
			studio.wait(0.5)
		end
	end

	-- The step for undo that has begun, or nil.
	local open_step: string? = nil
	local function end_step()
		local step = open_step
		open_step = nil
		if step then
			pcall(studio.end_step, step)
		end
	end

	-- Applies a plan as one step for undo.
	local function carry_out(p: plan.Plan, next_held: Held, is_whole: boolean): { types.Failure }
		if apply.is_nothing(p) then
			return p.failed
		end
		local has_begun, step = pcall(studio.begin_step, STEP_NAME)
		open_step = if has_begun then step else nil
		local is_done, failed = pcall(apply.run, studio, next_held, p, is_whole, pacer())
		end_step()
		if not is_done then
			return { { id = "", what = tostring(failed) } }
		end
		return failed :: any
	end

	local function tell_of(p: plan.Plan, failed: { types.Failure }, is_whole: boolean)
		local parts = {}
		for _, part in { { p.added, "added" }, { p.changed, "changed" }, { p.removed, "removed" } } :: { { any } } do
			if part[1] > 0 then
				table.insert(parts, `{part[1]} {part[2]}`)
			end
		end
		if #parts > 0 or not state.last then
			state.last = { what = if #parts > 0 then table.concat(parts, ", ") else "nothing to change", when = studio.time() }
		end
		-- What went well now is no failure any more.
		local list = {}
		if not is_whole then
			local is_told: { [string]: boolean } = {}
			for _, step in p.steps do
				is_told[step.node.id] = true
			end
			for _, id in p.forgotten do
				is_told[id] = true
			end
			for _, failure in state.failed do
				if failure.id ~= "" and not is_told[failure.id] then
					table.insert(list, failure)
				end
			end
		end
		for _, failure in failed do
			local at = (held :: Held).of[failure.id]
			local name = if at then at:GetFullName() .. ": " else ""
			table.insert(list, { id = failure.id, what = name .. failure.what })
		end
		state.failed = list
	end

	-- Stays with one program until that is over. Answers what went wrong, if something did.
	local function follow(project: Project): string?
		local address = `localhost:{project.port}/bloodmoon`
		local is_alive = true
		local trouble: string? = nil
		local wire: line.Line? = nil
		-- Packets that wait, and whether all of the tree has to be read again.
		local inbox: { types.Packet } = {}
		local has_to_read, is_ready, is_working = false, false, false

		local function close(why: string?)
			if is_alive then
				is_alive = false
				trouble = why
				if wire then
					wire.close()
				end
			end
		end
		current = { close = close }

		local function tell_applied(number: number, began: number, failed: { types.Failure })
			local list = {}
			for i, failure in failed do
				if i > MOST_FAILURES then
					table.insert(list, { id = "", what = `and {#failed - MOST_FAILURES} more` })
					break
				end
				list[i] = { id = failure.id, what = failure.what }
			end
			(wire :: line.Line).send({ applied = number, ms = math.round((studio.clock() - began) * 1000), failed = list })
		end

		local function read_tree(): types.Packet?
			local is_done, text = studio.ask(`http://{address}/tree`)
			if not is_done then
				close(`The project cannot be read: {text}`)
				return nil
			end
			local is_read, tree = pcall(packet.read, text, studio.decode)
			if not is_read then
				close(`The project cannot be read: {tree}`)
				return nil
			end
			return tree :: any
		end

		-- Applies what is there, in order. A second call while one is at work leaves it to that.
		local function work()
			if is_working then
				return
			end
			is_working = true
			while is_alive and (has_to_read or #inbox > 0) do
				await_edit()
				local began = studio.clock()
				local whole: plan.Whole? = nil
				if has_to_read then
					has_to_read = false
					whole = { session = project.session, spares = true }
				end
				local read = if whole then read_tree() else table.remove(inbox, 1)
				if not read then
					break
				end
				local next_packet: types.Packet = read
				local now = held :: Held
				if not whole then
					if next_packet.number <= now.number then
						continue
					elseif next_packet.number ~= now.number + 1 then
						has_to_read = true
						continue
					end
				end
				local is_done, p, next_held = pcall(plan.make, studio, now, next_packet, whole, pacer())
				if not is_done then
					if whole then
						close(tostring(p))
						break
					end
					has_to_read = true
					continue
				end
				local failed = carry_out(p, next_held, whole ~= nil)
				next_held.number = next_packet.number
				held = next_held
				if p.is_lost then
					has_to_read = true
				end
				tell_of(p, failed, whole ~= nil)
				tell_applied(next_packet.number, began, failed)
				show()
			end
			is_working = false
		end

		local function start_work()
			if is_ready then
				studio.spawn(work)
			end
		end

		local function settle()
			if is_ready and is_alive and wire and wire.is_open() then
				set("connected")
			end
		end

		local function listen(after: number)
			wire = line.open(studio, `{address}/changes?session={project.session}`, after, function()
				return if held then held.number else 0
			end, {
				opened = settle,
				packet = function(new)
					table.insert(inbox, new)
					start_work()
				end,
				missed = function(is_damaged)
					if is_damaged then
						state.note = "Studio cannot read single changes, so the whole project is read each time."
					end
					has_to_read = true
					start_work()
				end,
				again = function()
					is_stale = true
				end,
				closed = close,
			})
		end

		-- The first time in a session: all of it, after a yes where one is needed.
		local function begin(): boolean
			local tree = read_tree()
			if not tree then
				return false
			end
			listen(tree.number)
			local before: Held = held or { session = "", number = 0, of = {}, ours = {} }
			-- What of the person's own may go, or nil when nothing may be done yet.
			local allowed: { [Instance]: boolean }? = if known.is_known(project.name) then {} else nil
			while is_alive do
				await_edit()
				local began = studio.clock()
				local is_done, p, next_held = pcall(plan.make, studio, before, tree, { session = project.session, spares = false }, pacer())
				if not is_done then
					close(tostring(p))
					break
				end
				local is_allowed = allowed ~= nil
				for _, instance in p.foreign do
					is_allowed = is_allowed and (allowed :: any)[instance] == true
				end
				if not is_alive then
					break
				elseif is_allowed then
					known.add(project.name)
					if project.place or project.game then
						pcall(studio.take_ids, project.place, project.game)
					end
					local failed = carry_out(p, next_held, true)
					held = next_held
					is_stale = false
					tell_of(p, failed, true)
					tell_applied(tree.number, began, failed)
					return true
				end
				local names = {}
				for i = 1, math.min(3, #p.foreign) do
					names[i] = p.foreign[i]:GetFullName()
				end
				answer = nil
				state.question = {
					project = project.name, added = p.added, changed = p.changed, removed = p.removed,
					foreign = names, foreign_count = #p.foreign,
				}
				set("asking")
				while is_alive and answer == nil do
					studio.wait(0.1)
				end
				state.question = nil
				if not is_alive then
					break
				elseif not answer then
					set("off")
					close()
					break
				end
				-- The place may have changed while the question stood there, so it is compared again.
				allowed = {}
				for _, instance in p.foreign do
					(allowed :: any)[instance] = true
				end
				set("reading")
			end
			return false
		end

		state.project = project
		state.trouble = nil
		state.note = if project.version == version
			then nil
			else `bloodmoon {project.version} is running, and this plugin is from {version}. Restart Studio to update it.`
		set("reading")
		local is_connected
		if held and held.session == project.session and not is_stale then
			has_to_read = was_left
			listen(held.number)
			is_connected = true
		else
			is_connected = begin()
		end
		was_left = was_left and not is_connected
		if is_connected then
			is_ready = true
			settle()
			start_work()
			while is_alive do
				studio.wait(0.25)
			end
		end
		while is_working do
			studio.wait(0.05)
		end
		current = nil
		return trouble
	end

	-- Whether the person wants no connection.
	local function is_off(): boolean
		return state.status == "off"
	end

	local function run()
		while not is_stopped do
			if is_off() or not studio.is_edit() then
				studio.wait(0.5)
				continue
			end
			local found = search.run(studio, place)
			if is_stopped or is_off() then
				continue
			end
			local project = pick(found.projects)
			state.choices = if project then {} else found.projects
			if project then
				local why = follow(project)
				state.project = nil
				if not is_off() then
					state.trouble = why
					set("looking")
				end
				-- One that has been closed may be back at once.
				studio.wait(if why then BETWEEN_SEARCHES else 0.25)
			elseif #found.projects > 0 then
				set("choosing")
				studio.wait(BETWEEN_SEARCHES)
			else
				state.trouble, state.note = found.trouble, found.note
				set("looking")
				studio.wait(BETWEEN_SEARCHES)
			end
		end
	end

	-- The code of a script is not in Studio's history, so undo after an edit of a file may take back something older.
	studio.on_undo(function(name)
		if name == STEP_NAME and state.status == "connected" then
			state.note = "Undo took back a change that came from your files. Disconnect and Connect brings it back."
			show()
		end
	end)

	return {
		state = state,
		run = run,
		stop = function()
			is_stopped = true
			if current then
				current.close()
			end
			-- Studio would leave it open for good.
			end_step()
		end,
		connect = function()
			if state.status == "off" then
				state.trouble = nil
				set("looking")
			end
		end,
		disconnect = function()
			was_left = true
			set("off")
			if current then
				current.close()
			end
			show()
		end,
		answer = function(yes)
			answer = yes
		end,
		choose = function(project)
			picked = project.session
		end,
	}
end

return link
