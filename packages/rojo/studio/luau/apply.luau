--!strict
-- Does to the place what a plan says: takes away, makes and changes, and sets the references last.
local plan = require("./plan")
local types = require("./types")
local values = require("./values")

type Studio = types.Studio
type Node = types.Node
type Held = types.Held
type Step = types.Step

local apply = {}

-- How long the editor of an open script may take to accept new code.
local PATIENCE = 5

-- Whether there is nothing to do.
function apply.is_nothing(p: plan.Plan): boolean
	return p.added + p.changed + p.removed == 0
end

local function change_open(studio: Studio, script: Instance, code: string): (boolean, string?)
	local is_over, is_done, why = false, false, nil :: any
	studio.spawn(function()
		is_done, why = pcall(studio.change_open, script, code)
		is_over = true
	end)
	local began = studio.clock()
	while not is_over do
		if studio.clock() - began > PATIENCE then
			return false, "its editor does not answer"
		end
		studio.wait(0)
	end
	return is_done, if is_done then nil else tostring(why)
end

-- Gives a script its code. Answers why not, if it could not.
local function set_code(studio: Studio, script: Instance, code: string, is_new: boolean): string?
	if not is_new and studio.is_open(script) and change_open(studio, script, code) then
		return nil
	end
	local is_done, why = pcall(function()
		(script :: any).Source = code
	end)
	if is_done then
		return nil
	end
	-- `Source` may have a limit that the editor does not have.
	if change_open(studio, script, code) then
		return nil
	end
	return tostring(why)
end

-- Does it. `pause` is called often, and may let Studio go on for a moment. Answers what could not be done.
function apply.run(studio: Studio, held: Held, p: plan.Plan, is_whole: boolean, pause: () -> ()): { types.Failure }
	local failed = table.clone(p.failed)
	local function fail(id: string, what: string)
		table.insert(failed, { id = id, what = what })
	end

	for _, id in p.forgotten do
		held.of[id] = nil
	end
	for _, instance in p.gone do
		pause()
		local is_done, why = pcall(function()
			for _, below in instance:GetDescendants() do
				local ours = held.ours[below]
				if ours then
					held.of[ours.id] = nil
					held.ours[below] = nil
				end
			end
			-- Not destroyed, so that undo brings it back.
			instance.Parent = nil
		end)
		held.ours[instance] = nil
		if not is_done then
			fail("", `{instance.Name} cannot be removed: {why}`)
		end
	end

	-- What only `set` says of the node: all its properties, onto an instance that has none of them yet or some.
	local function set_all(at: Instance, node: Node, names: { string }): { string }
		local given = p.given[node.id]
		local ours = held.ours[at]
		local refused = {}
		if not given then
			if #names > 0 and #p.failed == 0 then
				fail(node.id, "its properties are missing")
			end
			return refused
		end
		for _, name in names do
			local why = values.set(studio, at, given, name, ours)
			if why then
				table.insert(refused, `{name}: {why}`)
			end
		end
		values.note(given, node.set, ours)
		return refused
	end

	-- A new instance as the node says, without a parent.
	local function make(step: Step): Instance?
		local node = step.node
		local class = node.class :: string
		local given = p.given[node.id]
		local is_from_model = given ~= nil and given.instance.ClassName == class
		local at: Instance
		if is_from_model then
			at = given.instance
		else
			local is_done, made = pcall(studio.new, class)
			if not is_done then
				fail(node.id, `cannot make a {class}: {made}`)
				return nil
			end
			at = made
		end
		at.Name = step.name :: string
		held.ours[at] = { id = node.id, parent = nil, given = {}, attributes = {}, tags = {} }
		-- The instance of the model has them already, but for those that no model can hold.
		local names = {}
		for _, name in step.set do
			if not is_from_model or given.loose[name] ~= nil then
				table.insert(names, name)
			end
		end
		for _, what in set_all(at, node, names) do
			fail(node.id, what)
		end
		if step.code then
			local why = set_code(studio, at, step.code, true)
			if why then
				fail(node.id, `Source: {why}`)
			end
		end
		return at
	end

	local function join(at: Instance, parent: Instance?, id: string)
		local is_done, why = pcall(function()
			at.Parent = parent
		end)
		if is_done then
			held.ours[at].parent = parent
		else
			fail(id, `cannot be put into its parent: {why}`)
		end
	end

	-- Puts another instance in the place of `old`, with all that is in that.
	local function exchange(step: Step, old: Instance)
		local fresh = make(step)
		if not fresh then
			return
		end
		for _, child in old:GetChildren() do
			local ours = held.ours[child]
			local is_moved = pcall(function()
				child.Parent = fresh
			end)
			if is_moved and ours then
				ours.parent = fresh
			end
		end
		held.of[step.node.id] = fresh
		held.ours[old] = nil
		join(fresh, old.Parent, step.node.id)
		old.Parent = nil
		pcall(function()
			local selected = studio.selected()
			local at = table.find(selected, old)
			if at then
				selected[at] = fresh
				studio.select(selected)
			end
		end)
	end

	local function change(step: Step, at: Instance)
		local node = step.node
		if step.name then
			at.Name = step.name
		end
		for _, name in step.cleared do
			-- With a value beside it, that is the default.
			local why = if table.find(node.set, name) then nil else values.clear(studio, at, name, held.ours[at])
			if why then
				fail(node.id, `{name} cannot go back to its default: {why}`)
			end
		end
		local refused: { string } = if #step.set > 0 then set_all(at, node, step.set) else {}
		for _, name in step.cleared do
			held.ours[at].given[name] = nil
		end
		local given = p.given[node.id]
		if #refused > 0 and is_whole and given.instance.ClassName == at.ClassName then
			-- No script may set these, but the instance of the model has them.
			step.name = step.name or at.Name
			step.set = node.set
			step.code = step.code or if node.source then (at :: any).Source else nil
			exchange(step, at)
			return
		end
		for _, what in refused do
			fail(node.id, what)
		end
		if step.code then
			local why = set_code(studio, at, step.code, false)
			if why then
				fail(node.id, `Source: {why}`)
			end
		end
	end

	-- What is new is put together first, and then into the place.
	local tops: { { at: Instance, parent: Instance, id: string } } = {}
	local loose: { [Instance]: boolean } = {}
	for _, step in p.steps do
		pause()
		local node = step.node
		local is_done, why = pcall(function()
			if step.at and step.anew then
				exchange(step, step.at)
			elseif step.at then
				change(step, step.at)
			else
				local parent = held.of[node.parent :: string]
				local at = if parent then make(step) else nil
				if at then
					held.of[node.id] = at
					if loose[parent] then
						join(at, parent, node.id)
					else
						table.insert(tops, { at = at, parent = parent, id = node.id })
					end
					loose[at] = true
				end
			end
		end)
		if not is_done then
			fail(node.id, tostring(why))
		end
	end
	for _, top in tops do
		pause()
		join(top.at, top.parent, top.id)
	end

	for _, node in p.refs do
		pause()
		local at = held.of[node.id]
		if not at then
			continue
		end
		for name, id in node.refs do
			local to = held.of[id]
			local can_read, current = values.get(at, name)
			if id ~= "" and not to then
				fail(node.id, `{name}: what it refers to is not in the place`)
			elseif not can_read or current ~= to then
				local is_done, why = pcall(function()
					(at :: any)[name] = to
				end)
				if not is_done and (to or values.clear(studio, at, name, held.ours[at])) then
					fail(node.id, `{name}: {why}`)
				end
			end
			held.ours[at].given[name] = if to then true else nil :: any
		end
	end
	return failed
end

return apply
