--!strict
-- What the window says and offers in each state, without a word on how it looks.
local link = require("./link")

export type Button = { text: string, press: () -> (), is_main: boolean? }
export type View = {
	-- Which of Studio's colors the state has.
	sign: "good" | "busy" | "none",
	title: string,
	-- One paragraph each.
	lines: { string },
	buttons: { Button },
	-- What is wrong, shown apart.
	problems: { string },
	-- Whether the person has to see it now.
	is_urgent: boolean,
}

local view = {}

local MOST_PROBLEMS = 5

local function count(n: number, one: string): string
	return if n == 1 then `1 {one}` else `{n} {one}s`
end

local function ask(q: link.Question): { string }
	local lines = {}
	if q.added + q.changed + q.removed == 0 then
		table.insert(lines, "This place has everything of the project already.")
	else
		table.insert(lines, `This adds {count(q.added, "instance")}, changes {q.changed} and removes {q.removed}.`)
	end
	if q.foreign_count > 0 then
		local names = table.concat(q.foreign, ", ")
		if q.foreign_count > #q.foreign then
			names ..= ` and {q.foreign_count - #q.foreign} more`
		end
		table.insert(lines, `Not in the project, so it would be removed: {names}`)
	end
	return lines
end

function view.of(l: link.Link): View
	local state = l.state
	local v: View = { sign = "none", title = "", lines = {}, buttons = {}, problems = {}, is_urgent = false }
	if state.status == "looking" then
		v.title = "Not connected"
		table.insert(v.lines, "Run bloodmoon -w --serve in your project. This window connects by itself.")
	elseif state.status == "off" then
		v.title = "Disconnected"
		table.insert(v.lines, "Nothing is changed until you connect again.")
		table.insert(v.buttons, { text = "Connect", press = l.connect, is_main = true })
	elseif state.status == "choosing" then
		v.title = "Which project?"
		v.is_urgent = true
		for _, project in state.choices do
			table.insert(v.buttons, {
				text = `{project.name} (port {project.port})`,
				press = function()
					l.choose(project)
				end,
			})
		end
	elseif state.status == "reading" then
		v.sign = "busy"
		v.title = "Connecting"
	elseif state.status == "asking" and state.question then
		v.sign = "busy"
		v.title = `Connect to {state.question.project}?`
		v.is_urgent = true
		v.lines = ask(state.question)
		table.insert(v.buttons, {
			text = "Yes",
			is_main = true,
			press = function()
				l.answer(true)
			end,
		})
		table.insert(v.buttons, {
			text = "No",
			press = function()
				l.answer(false)
			end,
		})
	elseif state.status == "connected" then
		v.sign = "good"
		v.title = "Connected"
		table.insert(v.buttons, { text = "Disconnect", press = l.disconnect })
	end
	if state.project and state.status ~= "asking" then
		table.insert(v.lines, 1, `{state.project.name} (port {state.project.port})`)
	end
	if state.last and state.status == "connected" then
		table.insert(v.lines, `Last change at {state.last.when}: {state.last.what}`)
	end
	if state.note then
		table.insert(v.lines, state.note)
	end
	if state.trouble then
		table.insert(v.problems, state.trouble)
	end
	for i, failure in state.failed do
		if i > MOST_PROBLEMS then
			table.insert(v.problems, `and {#state.failed - MOST_PROBLEMS} more`)
			break
		end
		table.insert(v.problems, failure.what)
	end
	return v
end

return view
