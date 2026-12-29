--!strict
-- What has to be done so that the place has what a packet says. Making a plan changes nothing.
--
-- Whose an instance is: `held.ours` has every instance that we put into the place in this run of the plugin, or that was
-- in the project too when the two were compared and the person had said yes. All others are the person's. That is not kept
-- when Studio closes: rather one question too many than work that is lost.
local types = require("./types")
local values = require("./values")

type Studio = types.Studio
type Node = types.Node
type Held = types.Held
type Step = types.Step

export type Plan = {
	gone: { Instance },
	steps: { Step },
	-- The ids that nobody has any more.
	forgotten: { string },
	-- The nodes with references, which are set last.
	refs: { Node },
	given: { [string]: types.Given },
	failed: { types.Failure },
	added: number,
	changed: number,
	removed: number,
	-- Which of those that go are the person's own.
	foreign: { Instance },
	-- The place is not as we left it, so only comparing all of it can help.
	is_lost: boolean,
}

-- How the whole tree is compared: `spares` leaves what is the person's own.
export type Whole = { session: string, spares: boolean }

local plan = {}

-- What a place has by itself and only once. It is found by its class, whatever its name, and never removed.
local ONCE = {
	Terrain = true,
	StarterPlayerScripts = true,
	StarterCharacterScripts = true,
	BubbleChatConfiguration = true,
	ChannelTabsConfiguration = true,
	ChatInputBarConfiguration = true,
	ChatWindowConfiguration = true,
}

local function is_once(class: string, parent: Instance): boolean
	return ONCE[class] or (class == "Camera" and parent.ClassName == "Workspace")
end

local function key_of(class: string, name: string, parent: Instance): string
	return if is_once(class, parent) then class else `{class}\0{name}`
end

-- The class and the name, or nothing for what Studio keeps from plugins.
local function read_child(child: Instance): (string?, string)
	local can_read, class, name = pcall(function()
		return child.ClassName, child.Name
	end)
	if can_read then
		return class :: string, name :: string
	end
	return nil, ""
end

-- What `at` needs to be as `node` says, or nil when it is already.
-- In the whole tree there is no telling what is the matter with a property that cannot be read, so it is left alone;
-- a change says that it is another one.
local function step_for(
	studio: Studio, p: Plan, ours: types.Ours?, node: Node, at: Instance, code: string?, open: { [Instance]: boolean }, is_whole: boolean
): Step?
	local set: { string } = {}
	if #node.set > 0 then
		local given = p.given[node.id]
		if given then
			set = values.different(studio, at, given, node.set, ours, not is_whole)
		end
	end
	local name = node.name
	if name and (at.Parent == studio.game or at == studio.game or at.Name == name or is_once(at.ClassName, at.Parent :: Instance)) then
		name = nil
	end
	if code then
		local now = if open[at] then studio.seen_code(at) else (at :: any).Source
		if now == code then
			code = nil
		end
	end
	if name or code or #set > 0 or #node.cleared > 0 then
		return { node = node, at = at, anew = false, name = name, code = code, set = set, cleared = node.cleared }
	end
	return nil
end

-- The references of `node` that the place does not have.
local function has_other_refs(held: Held, node: Node): boolean
	local at = held.of[node.id]
	for name, id in node.refs do
		local can_read, current = values.get(at, name)
		if not can_read or current ~= held.of[id] then
			return true
		end
	end
	return false
end

-- What an instance has from us that `node`, which is all of it, does not say any more.
local function given_before(node: Node, ours: types.Ours): { string }
	local says = {}
	for _, name in node.set do
		says[name] = true
	end
	for name in node.refs do
		says[name] = true
	end
	local list = {}
	for name in ours.given do
		if not says[name] then
			table.insert(list, name)
		end
	end
	if not says.Attributes and next(ours.attributes) ~= nil then
		table.insert(list, "Attributes")
	end
	if not says.Tags and next(ours.tags) ~= nil then
		table.insert(list, "Tags")
	end
	return list
end

-- Compares what the packet says with the place. With `whole` the packet has all of the tree, and what comes back beside
-- the plan is what is held once it is done; else that is `held` itself, with what was found.
function plan.make(studio: Studio, held: Held, packet: types.Packet, whole: Whole?, pause: () -> ()): (Plan, Held)
	local given, why = values.open(studio, packet)
	local p: Plan = {
		gone = {}, steps = {}, forgotten = {}, refs = {}, given = given, failed = {},
		added = 0, changed = 0, removed = 0, foreign = {}, is_lost = false,
	}
	if why then
		table.insert(p.failed, { id = "", what = `Studio cannot read the properties: {why}` })
	end
	local open = studio.open_scripts()
	local is_same_session = whole == nil or held.session == whole.session
	local next_held: Held = if whole
		then { session = whole.session, number = packet.number, of = {}, ours = {} }
		else held

	local function code_of(node: Node): string?
		return if node.source then packet.code(node) else nil
	end

	local function is_ours(instance: Instance): boolean
		local ours = held.ours[instance]
		return ours ~= nil and ours.parent == instance.Parent
	end

	-- Below what the person has taken away everything still has its parent, so that alone says nothing.
	local function is_in_place(at: Instance?): boolean
		return at ~= nil and (at == studio.game or at:IsDescendantOf(studio.game))
	end

	local gone: { [Instance]: boolean } = {}
	local function remove(instance: Instance)
		local count, foreign = 1, {}
		if not is_ours(instance) then
			table.insert(foreign, instance)
		end
		for _, below in instance:GetDescendants() do
			count += 1
			if not is_ours(below) then
				table.insert(foreign, below)
			end
		end
		if whole and whole.spares and #foreign > 0 then
			return
		end
		p.removed += count
		table.move(foreign, 1, #foreign, #p.foreign + 1, p.foreign)
		gone[instance] = true
		table.insert(p.gone, instance)
	end

	-- `at` stays, as Studio has it by itself, but the project has nothing in it any more.
	local function empty(at: Instance)
		for _, child in at:GetChildren() do
			if is_ours(child) then
				if is_once(child.ClassName, at) then
					empty(child)
				else
					remove(child)
				end
			end
		end
	end

	local none: { Node } = {}
	local below: { [string]: { Node } } = {}
	local is_new: { [string]: boolean } = {}
	for _, node in packet.nodes do
		if node.new then
			is_new[node.id] = true
			local parent = node.parent or ""
			if below[parent] then
				table.insert(below[parent], node)
			else
				below[parent] = { node }
			end
		end
	end

	local function make(node: Node)
		pause()
		p.added += 1
		table.insert(p.steps, {
			node = node, at = nil, anew = false, name = node.name, code = code_of(node), set = node.set, cleared = {},
		})
		for _, child in below[node.id] or none do
			make(child)
		end
	end

	local compare: (node: Node, at: Instance) -> ()

	-- Finds the instances that `at` has already for the new nodes below the node `id`.
	local function compare_below(id: string, at: Instance, keeps: boolean)
		local nodes = below[id] or none
		if #nodes == 0 and not whole then
			return
		end
		if at == studio.game then
			for _, node in nodes do
				local service = studio.service(node.class :: string)
				if service then
					compare(node, service)
				else
					table.insert(p.failed, { id = node.id, what = `this Studio has no service {node.class}` })
				end
			end
			if whole then
				for service in held.ours do
					if service.Parent == at and not next_held.ours[service] then
						empty(service)
					end
				end
			end
			return
		end

		local taken: { [string]: Instance } = {}
		local free: { [string]: { Instance } } = {}
		local rest: { Instance } = {}
		local by_id: { [string]: boolean } = {}
		if is_same_session then
			for _, node in nodes do
				by_id[node.id] = true
			end
		end
		for _, child in at:GetChildren() do
			local class, name = read_child(child)
			local ours = held.ours[child]
			if not class or gone[child] then
				continue
			elseif ours and by_id[ours.id] and held.of[ours.id] == child then
				taken[ours.id] = child
			elseif whole or not is_ours(child) then
				local key = key_of(class, name, at)
				if free[key] then
					table.insert(free[key], child)
				else
					free[key] = { child }
				end
				table.insert(rest, child)
			end
		end

		local used: { [Instance]: boolean } = {}
		local first: { [string]: number } = {}
		for _, node in nodes do
			local found = taken[node.id]
			if not found then
				local key = key_of(node.class :: string, node.name :: string, at)
				local i = first[key] or 1
				found = if free[key] then free[key][i] else nil :: any
				first[key] = i + 1
			end
			if found then
				used[found] = true
				compare(node, found)
			else
				make(node)
			end
		end
		if whole then
			for _, child in rest do
				if used[child] then
					continue
				elseif is_once(child.ClassName, at) then
					if is_ours(child) then
						empty(child)
					end
				elseif is_ours(child) or (not keeps and child.Archivable) then
					-- What is not archivable is no part of the place: another plugin has put it there for a while.
					remove(child)
				end
			end
		end
	end

	-- `at` is the instance of `node`, which is new to us.
	function compare(node: Node, at: Instance)
		pause()
		next_held.of[node.id] = at
		local before = if is_ours(at) or at.Parent == studio.game then held.ours[at] else nil
		local ours: types.Ours = {
			id = node.id,
			parent = at.Parent,
			given = if before then table.clone(before.given) else {},
			attributes = if before then before.attributes else {},
			tags = if before then before.tags else {},
		}
		next_held.ours[at] = ours
		local step: Step?
		if node.class ~= at.ClassName and at ~= studio.game then
			step = {
				node = node, at = at, anew = true, name = node.name, code = code_of(node), set = node.set, cleared = {},
			}
		else
			if before then
				node.cleared = given_before(node, before)
			end
			step = step_for(studio, p, ours, node, at, code_of(node), open, whole ~= nil)
			if not step and p.given[node.id] then
				values.note(p.given[node.id], node.set, ours)
			end
		end
		if step then
			table.insert(p.steps, step)
			p.changed += 1
		end
		compare_below(node.id, at, node.keepsUnknown == true)
	end

	if whole then
		local root = (below[""] or none)[1]
		if not root or root.class ~= "DataModel" then
			error("This project is a model, not a place, so it cannot be put into Studio.", 0)
		end
		compare(root, studio.game)
	else
		for _, id in packet.removed do
			local at = held.of[id]
			table.insert(p.forgotten, id)
			if not at or not at.Parent then
				continue
			elseif at.Parent == studio.game or is_once(at.ClassName, at.Parent) then
				empty(at)
			else
				remove(at)
			end
		end
		local parents = {}
		for _, node in packet.nodes do
			if node.new then
				local parent = node.parent :: string
				if not is_new[parent] and not parents[parent] then
					parents[parent] = true
					local at = held.of[parent]
					if at and is_in_place(at) then
						compare_below(parent, at, true)
					else
						p.is_lost = true
					end
				end
				continue
			end
			local at = held.of[node.id]
			if not at or not is_in_place(at) then
				p.is_lost = true
			elseif node.class then
				table.insert(p.steps, {
					node = node, at = at, anew = true, name = node.name or at.Name, code = code_of(node), set = node.set, cleared = {},
				})
				p.changed += 1
			else
				local step = step_for(studio, p, held.ours[at], node, at, code_of(node), open, whole ~= nil)
				if step then
					table.insert(p.steps, step)
					p.changed += 1
				end
			end
		end
	end

	local has_step = {}
	for _, step in p.steps do
		has_step[step.node.id] = true
	end
	for _, node in packet.nodes do
		if next(node.refs) ~= nil then
			table.insert(p.refs, node)
			if not whole then
				for _, id in node.refs do
					if held.of[id] and not is_in_place(held.of[id]) then
						p.is_lost = true
					end
				end
			end
			if not has_step[node.id] and next_held.of[node.id] and has_other_refs(next_held, node) then
				p.changed += 1
			end
		end
	end
	return p, next_held
end

return plan
