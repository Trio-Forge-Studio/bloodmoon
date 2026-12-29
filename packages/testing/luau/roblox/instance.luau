-- Instances: the tree, names, parents, and the signals that tell of changes.
-- What one class has more is its behavior, given with `define` by the part that knows it.

local creation = require("./creation")
local kind = require("./kind")
local missing = require("./missing")
local property = require("./property")
local signal = require("./signal")

local STATE = {}
-- Roblox warns of a `WaitForChild` without a time limit after this long.
local LONG_WAIT = 5

-- Stands for every empty table of an instance until something is written to it: most never have any.
local NOTHING = table.freeze({})

-- Properties that files, and the database, keep under a name that scripts do not see.
local STORED = {
	FluidFidelity = "FluidFidelityInternal",
	InputSink = "Sink",
	MaxFrictionTorque = "MaxFrictionTorqueXml",
	Style = "style",
	Value = "value",
}

-- The types an attribute can have.
local ATTRIBUTES = {}
for name in
	string.gmatch(
		"string boolean number UDim UDim2 BrickColor Color3 Vector2 Vector3 CFrame NumberSequence ColorSequence"
			.. " NumberRange Rect Font EnumItem Instance",
		"%S+"
	)
do
	ATTRIBUTES[name] = true
end

export type Behavior = {
	-- Called as methods; the first argument is the instance, already checked.
	methods: { [string]: (...any) -> ...any }?,
	-- A property that is worked out when it is read, and what is done when it is set.
	get: { [string]: (any) -> any }?,
	set: { [string]: (any, any) -> () }?,
	-- Called when one of the class is made.
	begin: ((any) -> ())?,
	-- Called when somebody connects to the event; may raise.
	guard: { [string]: () -> () }?,
	-- Called with the instance and one of its children: before that one leaves, and after it came.
	leaves: ((any, any) -> ())?,
	arrived: ((any, any) -> ())?,
	-- Called after somebody connected to the event.
	opened: { [string]: (any) -> () }?,
	-- What a callback may be set to: called with the instance and the function, or nil.
	callback: { [string]: (any, any) -> () }?,
}

-- parts: classes, members(class, name), clock, is_deferred(), warn(text), tagged(object, tag, is_in, is_quiet?),
-- text_at(source) and find_id(id) for what the values of a tree point at, is_empty(class), by_side(text)
return function(parts: any)
	local classes, members, clock = parts.classes, parts.members, parts.clock
	local instances = {}
	local behaviors: { [string]: Behavior } = {}
	local meta: any = kind.define("Instance", {})

	local function state_of(object: any): any
		return rawget(object, STATE)
	end

	local function is_instance(value: any): boolean
		return type(value) == "table" and getmetatable(value) == meta
	end

	-- One of the tables of a state, to write in.
	local function own(state: any, field: string): any
		if state[field] == NOTHING then
			state[field] = {}
		end
		return state[field]
	end

	local function copy_of(held: any): any
		return if held == NOTHING then held else table.clone(held)
	end

	-- The first argument of a method: `part.Destroy()` in place of `part:Destroy()` has none.
	local function self_of(value: any, method: string): any
		if not is_instance(value) then
			error(`Expected ':' not '.' calling member function {method}`, 0)
		end
		return state_of(value)
	end

	-- What `find_behavior` found: by field, class and name.
	local found_before: { [string]: { [string]: { [string]: any } } } = {}

	local function search_behavior(class: string, field: string, name: string): any
		for _, above in classes.chain(class) do
			local behavior: any = behaviors[above.name]
			if behavior and behavior[field] and behavior[field][name] then
				return behavior[field][name]
			end
		end
		return nil
	end

	local function find_behavior(class: string, field: string, name: string): any
		local of_field = found_before[field]
		if not of_field then
			of_field = {}
			found_before[field] = of_field
		end
		local of_class = of_field[class]
		if not of_class then
			of_class = {}
			of_field[class] = of_class
		end
		local found = of_class[name]
		if found == nil then
			found = search_behavior(class, field, name) or false
			of_class[name] = found
		end
		return found or nil
	end

	local find_property = classes.property

	-- The project's tree is large and a spec file sees little of it, so instances are made from it one level at a time, when
	-- somebody looks at the children of one. Everything reads them through here.
	local create: (string) -> any
	local take: (any, any) -> ()

	local function children_of(state: any): { any }
		local pending = state.pending
		if pending then
			state.pending = nil
			for _, node in pending.nodes do
				local child = create(node.class)
				local new = state_of(child)
				new.parent = pending.object
				take(child, node)
				if node.children and #node.children > 0 then
					new.pending = { object = child, nodes = node.children }
				end
				table.insert(own(state, "children"), child)
			end
		end
		return state.children
	end

	-- The default in the database is that of the class itself; one that cannot be created has them of those above it.
	local function written_default(class: string, name: string): any
		for _, above in classes.chain(class) do
			if above.defaults[name] then
				return classes.default(above, name)
			end
		end
		return nil
	end

	local function default_of(class: string, found: any): any
		local given = written_default(class, found.name)
		if not given and STORED[found.name] then
			given = written_default(class, STORED[found.name])
		end
		return if given then (property.make(found.kind, given)) else nil
	end

	-- Those of the tree that were made, by their ids: one stays the same when it is moved.
	local by_id: { [number]: any } = {}

	-- What the tree says of an instance, `told`, becomes values one by one, when somebody asks. nil when that went well, or
	-- why it did not: then it stays as it is told, and every reading fails.
	local function settle(state: any, name: string): string?
		local given = state.told and state.told[name]
		if not given then
			return nil
		end
		local found = find_property(state.class, name)
		local value, why = nil, nil
		if given.Unstored then
			why = "the project sets it, which rojo serve does in Studio and rojo build does not"
		elseif given.Follows then
			why = `it follows from {given.Follows}, which the project or a model sets`
		elseif not found then
			why = "the project or a model sets it, and the classes known here do not have it"
		elseif given.Ref then
			value = by_id[given.Ref] or parts.find_id(given.Ref)
			why = if value then nil else "it is an instance that is not there"
		else
			if type(given.String) == "table" then
				given = { String = parts.text_at(given.String) }
			end
			value, why = property.told(found.kind, found.stored, given)
		end
		if not why then
			state.told[name] = nil
			own(state, "values")[name] = value
		end
		return why
	end

	-- For one that gets another value now: what was told of it is of the past, and so are those it was to follow from. What
	-- follows from it is known again when it follows from no other.
	local function forget(state: any, name: string)
		if not state.told or not settle(state, name) then
			return
		end
		local told = state.told
		local source, changes = told[name].Follows, told[name].Unstored
		told[name] = nil
		if source then
			told[source] = nil
		end
		local left: string? = nil
		for other, given in told do
			if given.Unstored == name then
				told[other] = nil
			elseif given.Unstored and given.Unstored == changes then
				left = other
			end
		end
		if changes and told[changes] and told[changes].Follows then
			told[changes] = if left then { Follows = left } else nil
		end
	end

	local function check_told(state: any, name: string, level: number)
		local why = settle(state, name)
		if why then
			missing.raise(`The value of {state.class}.{name}`, why, level + 1)
		end
	end

	-- What a property is before anybody sets it. nil when that is not known.
	local function first_value(state: any, found: any): any
		local value = default_of(state.class, found)
		if value == nil then
			local new = property.renewed(found.stored)
			if new then
				value = property.address(state.told and state.told[new] or written_default(state.class, new))
			end
		end
		return value
	end

	local function read_property(object: any, found: any, level: number): any
		local state = rawget(object, STATE)
		local value = state.values[found.name]
		if value == nil and state.told then
			check_told(state, found.name, level + 1)
			value = state.values[found.name]
		end
		if value ~= nil then
			return value
		elseif property.may_be_nil(found.kind) and found.access == "rw" then
			return nil
		end
		value = first_value(state, found)
		if value == nil then
			missing.raise(
				`The value of {found.class}.{found.name}`,
				if found.stored == "-" then "Roblox's engine works it out" else nil,
				level + 1
			)
		end
		-- Kept, so that a table or a value is made once.
		own(state, "values")[found.name] = value
		return value
	end

	local function find_member(class: string, name: string): (string?, string?)
		for _, above in classes.chain(class) do
			local found = members(above.name, name)
			if found then
				return found, above.name
			end
		end
		return nil, nil
	end

	local function is_a(state: any, name: string): boolean
		for _, class in classes.chain(state.class) do
			if class.name == name then
				return true
			elseif class.unknown and name ~= "Instance" then
				missing.raise(`The class {class.name}`, `so IsA("{name}") cannot be answered`, 3)
			end
		end
		return false
	end

	-- What an unknown class is above Instance nobody asked here, so it is no reason to stop.
	local function is_value(state: any): boolean
		for _, class in classes.chain(state.class) do
			if class.name == "ValueBase" then
				return true
			end
		end
		return false
	end

	local function full_name(object: any): string
		local state = state_of(object)
		local text = state.name
		local above = state.parent
		-- The DataModel is not part of the name, except of its own.
		while above and state_of(above).class ~= "DataModel" do
			text = `{state_of(above).name}.{text}`
			above = state_of(above).parent
		end
		return text
	end

	local function find_child(state: any, name: string): any
		for _, child in children_of(state) do
			if state_of(child).name == name then
				return child
			end
		end
		return nil
	end

	-- In the order of the tree: a child, then what is in it, then the next child.
	local function each_descendant(state: any, visit: (any) -> boolean?): boolean
		for _, child in table.clone(children_of(state)) do
			if visit(child) or each_descendant(state_of(child), visit) then
				return true
			end
		end
		return false
	end

	local function event(object: any, name: string): any
		local state = state_of(object)
		local found = state.signals[name]
		if not found then
			local label = if state.class == "DataModel" or state.class == "RunService"
				then `{state.class}.{name}`
				else `{full_name(object)}.{name}`
			local opened = find_behavior(state.class, "opened", name)
			found = signal.new(
				name,
				clock,
				parts.is_deferred,
				find_behavior(state.class, "guard", name),
				label,
				opened and function()
					opened(object)
				end
			)
			own(state, "signals")[name] = found
			if state.destroyed then
				signal.disconnect_all(found)
			end
		end
		return found
	end

	-- Fires only when somebody asked for the event before.
	local function fire(object: any, name: string, ...: any)
		local found = state_of(object).signals[name]
		if found then
			signal.fire(found, ...)
		end
	end

	-- Who hears of every change, before the program does, and who of a property whose signal is asked for: `instances.watch`.
	local watching: ((object: any, name: string) -> ())? = nil
	local watching_signals: ((object: any, name: string) -> ())? = nil

	local function changed(object: any, name: string)
		if watching and name ~= "Parent" then
			watching(object, name)
		end
		-- `Changed` comes first, whoever was connected first: seen in Studio 0.751, at once and deferred.
		if is_value(state_of(object)) then
			-- The values tell what they are now, and only that.
			if name == "Value" then
				fire(object, "Changed", object.Value)
			end
		else
			fire(object, "Changed", name)
		end
		local own_signal = state_of(object).property_signals[name]
		if own_signal then
			signal.fire(own_signal)
		end
	end

	local function not_member(object: any, name: any): never
		local state = state_of(object)
		local text = `{tostring(name)} is not a valid member of {state.class} "{full_name(object)}"`
		if not classes.class(state.class) then
			-- Do not say that Roblox lacks it when we only do not know.
			text ..= `\nbloodmoon test does not know the class {state.class}. Mock it, or run this spec in Roblox.`
		elseif parts.is_empty(state.class) then
			text = parts.by_side(text)
		end
		-- No place in front, as in all that Roblox's engine throws and not Luau.
		error(text, 0)
	end

	-- Those who wait for a child hear of it when it comes, and when one that is there gets the name.
	local function wake(parent: any, child: any)
		local waiters = state_of(parent).waiters
		if waiters then
			for _, waiter in table.clone(waiters) do
				if waiter.name == state_of(child).name then
					waiter.wake(child)
				end
			end
		end
	end

	local function in_game(object: any): boolean
		local at = object
		while at do
			if state_of(at).class == "DataModel" then
				return true
			end
			at = state_of(at).parent
		end
		return false
	end

	-- Tells CollectionService of the tags of those that came into the game or left it.
	local function tell_tags(moved: { any }, is_in: boolean)
		for _, one in moved do
			for _, tag in table.clone(state_of(one).tags) do
				-- A handler may have moved it back.
				if in_game(one) == is_in then
					parts.tagged(one, tag, is_in)
				end
			end
		end
	end

	-- The first of `above` and of what it is in that has `parent` in it too, or is it.
	local function common(above: any, parent: any): any
		while above do
			local at = parent
			while at do
				if at == above then
					return above
				end
				at = state_of(at).parent
			end
			above = state_of(above).parent
		end
		return nil
	end

	-- `is_last`: it is destroyed, and locked already.
	local function set_parent(object: any, parent: any, is_last: boolean?)
		local state = state_of(object)
		local old = state.parent
		if state.locked and not is_last then
			local before = if old then state_of(old).name else "NULL"
			local after = if parent then state_of(parent).name else "NULL"
			error(
				`The Parent property of {state.name} is locked, current parent: {before}, new parent {after}`,
				0
			)
		elseif old == parent then
			return
		elseif parent == object then
			error(`Attempt to set {full_name(object)} as its own parent`, 0)
		end
		local above = parent
		while above do
			if above == object then
				error(
					`Attempt to set parent of {full_name(object)} to {full_name(parent)} would result in circular reference`,
					0
				)
			end
			above = state_of(above).parent
		end

		local moved = { object }
		each_descendant(state, function(child)
			table.insert(moved, child)
			return false
		end)
		local was_in = old ~= nil and in_game(old)
		-- For this one and those above it nothing is removed or added.
		local shared = common(old, parent)
		if old then
			local behavior = behaviors[state_of(old).class]
			if behavior and behavior.leaves then
				behavior.leaves(old, object)
			end
			above = old
			while above and above ~= shared do
				if state_of(above).signals.DescendantRemoving then
					for _, one in moved do
						fire(above, "DescendantRemoving", one)
					end
				end
				above = state_of(above).parent
			end
			children_of(state_of(old))
			local list = own(state_of(old), "children")
			local at = table.find(list, object)
			if at then
				table.remove(list, at)
			end
		end
		state.parent = parent
		if parent then
			children_of(state_of(parent))
			table.insert(own(state_of(parent), "children"), object)
		end
		if watching then
			watching(object, "Parent")
		end
		if old then
			fire(old, "ChildRemoved", object)
		end
		local is_in = parent ~= nil and in_game(parent)
		if was_in and not is_in then
			tell_tags(moved, false)
		end
		-- A handler may have moved it again: then the rest was told already.
		if parent and state.parent == parent then
			fire(parent, "ChildAdded", object)
			local behavior = behaviors[state_of(parent).class]
			if behavior and behavior.arrived then
				behavior.arrived(parent, object)
			end
			above = parent
			while above and above ~= shared do
				if state_of(above).signals.DescendantAdded then
					for _, one in moved do
						fire(above, "DescendantAdded", one)
					end
				end
				above = state_of(above).parent
			end
		end
		if is_in and not was_in then
			tell_tags(moved, true)
		end
		for _, one in moved do
			fire(one, "AncestryChanged", object, parent)
		end
		changed(object, "Parent")
		if parent and state.parent == parent then
			wake(parent, object)
		end
	end

	function create(class: string): any
		local object = setmetatable({}, meta)
		rawset(object, STATE, {
			class = class,
			name = creation.names[class] or class,
			parent = nil,
			children = NOTHING,
			values = NOTHING,
			signals = NOTHING,
			property_signals = NOTHING,
			attributes = NOTHING,
			attribute_signals = NOTHING,
			-- In the order they were added.
			tags = NOTHING,
			locked = false,
			destroyed = false,
		})
		local behavior = behaviors[class]
		if behavior and behavior.begin then
			behavior.begin(object)
		end
		return object
	end

	-- What a node of the tree says of the instance that is made for it. Nobody is told, and no value is made yet.
	function take(object: any, node: any)
		local state = state_of(object)
		state.name = node.name
		state.node = node
		if node.source ~= nil then
			state.kept = state.kept or {}
			state.kept.source = node.source
		end
		if node.id then
			by_id[node.id] = object
		end
		local told = node.properties
		if not told then
			return
		end
		-- All worlds have the same tree.
		told = table.clone(told)
		if told.Attributes then
			state.told_attributes = table.clone(told.Attributes.Attributes)
			told.Attributes = nil
		end
		if told.Tags then
			state.tags = table.clone(told.Tags.Tags)
			told.Tags = nil
			if in_game(object) then
				for _, tag in state.tags do
					parts.tagged(object, tag, true, true)
				end
			end
		end
		for name in told do
			if state.values[name] ~= nil then
				state.values[name] = nil
			end
		end
		state.told = told
	end

	local function destroy(object: any)
		local state = state_of(object)
		if state.destroyed then
			return
		end
		fire(object, "Destroying")
		if not state.locked then
			-- First, as those who hear of it may not put it anywhere any more.
			state.locked = true
			set_parent(object, nil, true)
		end
		state.destroyed = true
		-- Nobody has seen these.
		state.pending = nil
		for _, group in { state.signals, state.property_signals, state.attribute_signals } do
			for _, one in group do
				signal.disconnect_all(one)
			end
		end
		for _, child in table.clone(children_of(state)) do
			destroy(child)
		end
	end

	local base: { [string]: (...any) -> ...any } = {}

	function base.Destroy(self: any)
		local state = self_of(self, "Destroy")
		if state.locked and not state.destroyed then
			error(`The Parent property of {state.name} is locked, current parent: Game, new parent NULL`, 0)
		end
		destroy(self)
	end

	function base.ClearAllChildren(self: any)
		for _, child in table.clone(children_of(self_of(self, "ClearAllChildren"))) do
			destroy(child)
		end
	end

	function base.IsA(self: any, name: any): boolean
		local state = self_of(self, "IsA")
		kind.argument(name, "string", 1, "IsA")
		return is_a(state, name)
	end

	function base.GetFullName(self: any): string
		self_of(self, "GetFullName")
		return full_name(self)
	end

	function base.GetChildren(self: any): { any }
		return table.clone(children_of(self_of(self, "GetChildren")))
	end

	function base.GetDescendants(self: any): { any }
		local list = {}
		each_descendant(self_of(self, "GetDescendants"), function(child)
			table.insert(list, child)
			return false
		end)
		return list
	end

	local function search(state: any, recursive: any, test: (any) -> boolean): any
		for _, child in children_of(state) do
			if test(state_of(child)) then
				return child
			end
		end
		local found = nil
		if recursive then
			each_descendant(state, function(child)
				if test(state_of(child)) then
					found = child
				end
				return found ~= nil
			end)
		end
		return found
	end

	local function search_up(state: any, test: (any) -> boolean): any
		local above = state.parent
		while above do
			if test(state_of(above)) then
				return above
			end
			above = state_of(above).parent
		end
		return nil
	end

	-- The name that a method is given. Roblox takes a number as a name too.
	local function text_of(value: any, method: string): string
		if type(value) == "number" then
			return tostring(value)
		end
		if value ~= nil and type(value) ~= "string" then
			-- Roblox only prints this, and finds nothing.
			clock.say(`argument #1 expects a string, but {kind.typeof(value)} was passed`)
			return ""
		end
		kind.argument(value, "string", 1, method, 2)
		return value
	end

	function base.FindFirstChild(self: any, name: any, recursive: any): any
		local state = self_of(self, "FindFirstChild")
		local text = text_of(name, "FindFirstChild")
		return search(state, recursive, function(child)
			return child.name == text
		end)
	end

	function base.FindFirstDescendant(self: any): never
		self_of(self, "FindFirstDescendant")
		error("FindFirstDescendant is disabled in Roblox. Use FindFirstChild with true as its second argument.", 0)
	end

	function base.FindFirstChildOfClass(self: any, name: any): any
		local state = self_of(self, "FindFirstChildOfClass")
		local text = text_of(name, "FindFirstChildOfClass")
		return search(state, false, function(child)
			return child.class == text
		end)
	end

	function base.FindFirstChildWhichIsA(self: any, name: any, recursive: any): any
		local state = self_of(self, "FindFirstChildWhichIsA")
		local text = text_of(name, "FindFirstChildWhichIsA")
		return search(state, recursive, function(child)
			return is_a(child, text)
		end)
	end

	function base.FindFirstAncestor(self: any, name: any): any
		local state = self_of(self, "FindFirstAncestor")
		local text = text_of(name, "FindFirstAncestor")
		return search_up(state, function(above)
			return above.name == text
		end)
	end

	function base.FindFirstAncestorOfClass(self: any, name: any): any
		local state = self_of(self, "FindFirstAncestorOfClass")
		local text = text_of(name, "FindFirstAncestorOfClass")
		return search_up(state, function(above)
			return above.class == text
		end)
	end

	function base.FindFirstAncestorWhichIsA(self: any, name: any): any
		local state = self_of(self, "FindFirstAncestorWhichIsA")
		local text = text_of(name, "FindFirstAncestorWhichIsA")
		return search_up(state, function(above)
			return is_a(above, text)
		end)
	end

	local function is_above(above: any, object: any): boolean
		local at = state_of(object).parent
		while at do
			if at == above then
				return true
			end
			at = state_of(at).parent
		end
		return false
	end

	function base.IsAncestorOf(self: any, other: any): boolean
		self_of(self, "IsAncestorOf")
		kind.argument(other, "Instance", 1, "IsAncestorOf")
		return is_above(self, other)
	end

	function base.IsDescendantOf(self: any, other: any): boolean
		self_of(self, "IsDescendantOf")
		kind.argument(other, "Instance", 1, "IsDescendantOf")
		return is_above(other, self)
	end

	function base.WaitForChild(self: any, name: any, limit: any): any
		local state = self_of(self, "WaitForChild")
		local text = text_of(name, "WaitForChild")
		if limit ~= nil then
			kind.argument(limit, "number", 2, "WaitForChild")
		end
		local found = find_child(state, text)
		if found then
			return found
		end
		local thread = coroutine.running()
		local waiter = { name = text, wake = nil :: any }
		local label = `{full_name(self)}:WaitForChild("{text}")`
		local stop = if limit
			then clock.after(limit, false, function()
				waiter.wake(nil)
			end)
			else clock.after(LONG_WAIT, true, function()
				parts.warn(`Infinite yield possible on '{label}'`)
			end)
		waiter.wake = function(child: any)
			local at = table.find(state.waiters, waiter)
			if at then
				table.remove(state.waiters, at)
			end
			stop()
			if coroutine.status(thread) == "suspended" then
				clock.resume(thread, child)
			end
		end
		state.waiters = state.waiters or {}
		table.insert(state.waiters, waiter)
		clock.sleeps(
			if parts.is_empty(state.class)
				then `{label} (empty, as this spec runs as a player: \`// @test-side both\` brings its content back)`
				else label
		)
		return coroutine.yield()
	end

	function base.GetPropertyChangedSignal(self: any, name: any): any
		local state = self_of(self, "GetPropertyChangedSignal")
		kind.argument(name, "string", 1, "GetPropertyChangedSignal")
		if not find_property(state.class, name) and not find_behavior(state.class, "get", name) then
			if classes.class(state.class) then
				error(`{name} is not a valid property name.`, 0)
			end
			missing.raise(`The property {state.class}.{name}`, nil, 2)
		end
		local found = state.property_signals[name]
		if not found then
			found = signal.new(name, clock, parts.is_deferred, nil, `{full_name(self)}:GetPropertyChangedSignal("{name}")`)
			own(state, "property_signals")[name] = found
			if watching_signals then
				watching_signals(self, name)
			end
		end
		return found
	end

	-- As if the default were set: the signals fire when that is another value.
	function base.ResetPropertyToDefault(self: any, name: any)
		local state = self_of(self, "ResetPropertyToDefault")
		kind.argument(name, "string", 1, "ResetPropertyToDefault")
		local found = find_property(state.class, name)
		if not found then
			if classes.class(state.class) then
				error(`{name} is not a valid property name.`, 0)
			end
			missing.raise(`The property {state.class}.{name}`, nil, 2)
		end
		local value = nil
		if found.access == "rw" and not property.may_be_nil(found.kind) then
			local known = classes.class(state.class)
			if not known or not known.creatable or creation.refused[state.class] then
				missing.raise(`The default of {state.class}.{name}`, nil, 2)
			end
			if name == "WorldPivot" then
				missing.raise("The default of Model.WorldPivot", "Roblox works it out from the parts", 2)
			end
			-- Roblox's default is what an instance has that code just made.
			value = instances.library.new(state.class)[name]
		end
		self[name] = value
	end

	-- Attributes --------------------------------------------------------------------------------------------------

	local function check_attribute(name: any, method: string)
		kind.argument(name, "string", 1, method, 2)
		local illegal = string.match(name, "[^%w_%.%-/]")
		if name == "" then
			error('Attribute name cannot be empty ("")', 0)
		elseif #name > 100 then
			error(`Attribute name exceeds 100 character limit ("{name}")`, 0)
		elseif illegal then
			error(`Attribute name contains illegal character '{illegal}' ("{name}")`, 0)
		elseif string.sub(name, 1, 3) == "RBX" then
			error(`Attempt to assign attribute {name}. CoreScript permission required`, 0)
		end
	end

	-- As `settle`, for an attribute.
	local function settle_attribute(state: any, name: string): string?
		local given = state.told_attributes and state.told_attributes[name]
		if not given then
			return nil
		elseif type(given.String) == "table" then
			given = { String = parts.text_at(given.String) }
		end
		local value, why = property.make("", given)
		if not why then
			state.told_attributes[name] = nil
			own(state, "attributes")[name] = value
		end
		return why
	end

	local function check_attributes(state: any, name: string)
		local why = settle_attribute(state, name)
		if why then
			missing.raise(`The value of the attribute "{name}" of {state.name}`, why, 3)
		end
	end

	function base.GetAttribute(self: any, name: any): any
		local state = self_of(self, "GetAttribute")
		kind.argument(name, "string", 1, "GetAttribute")
		check_attributes(state, name)
		return state.attributes[name]
	end

	function base.GetAttributes(self: any): { [string]: any }
		local state = self_of(self, "GetAttributes")
		for name in table.clone(state.told_attributes or NOTHING) do
			check_attributes(state, name)
		end
		return table.clone(state.attributes)
	end

	function base.SetAttribute(self: any, name: any, value: any)
		local state = self_of(self, "SetAttribute")
		check_attribute(name, "SetAttribute")
		if value ~= nil and not ATTRIBUTES[kind.typeof(value)] then
			local found = kind.typeof(value)
			if found == "table" then
				found = if #value > 0 or next(value) == nil then "Array" else "Dictionary"
			elseif found == "function" then
				found = "Function"
			end
			error(`{found} is not a supported attribute type`, 0)
		end
		if settle_attribute(state, name) then
			state.told_attributes[name] = nil
		elseif state.attributes[name] == value then
			return
		end
		own(state, "attributes")[name] = value
		if state.attribute_signals[name] then
			signal.fire(state.attribute_signals[name])
		end
		fire(self, "AttributeChanged", name)
	end

	function base.GetAttributeChangedSignal(self: any, name: any): any
		local state = self_of(self, "GetAttributeChangedSignal")
		kind.argument(name, "string", 1, "GetAttributeChangedSignal")
		local found = state.attribute_signals[name]
		if not found then
			local label = `{full_name(self)}:GetAttributeChangedSignal("{name}")`
			found = signal.new(name, clock, parts.is_deferred, nil, label)
			own(state, "attribute_signals")[name] = found
		end
		return found
	end

	-- Tags --------------------------------------------------------------------------------------------------------

	function base.AddTag(self: any, tag: any)
		local state = self_of(self, "AddTag")
		kind.argument(tag, "string", 1, "AddTag")
		if not table.find(state.tags, tag) then
			table.insert(own(state, "tags"), tag)
			if in_game(self) then
				parts.tagged(self, tag, true)
			end
		end
	end

	function base.RemoveTag(self: any, tag: any)
		local state = self_of(self, "RemoveTag")
		kind.argument(tag, "string", 1, "RemoveTag")
		local at = table.find(state.tags, tag)
		if at then
			table.remove(own(state, "tags"), at)
			-- One that is on its way out of the game counts as in it until all have heard.
			parts.tagged(self, tag, false)
		end
	end

	function base.HasTag(self: any, tag: any): boolean
		local state = self_of(self, "HasTag")
		kind.argument(tag, "string", 1, "HasTag")
		return table.find(state.tags, tag) ~= nil
	end

	function base.GetTags(self: any): { string }
		return table.clone(self_of(self, "GetTags").tags)
	end

	-- Clone -------------------------------------------------------------------------------------------------------

	local function clone(object: any, copies: { [any]: any }): any
		local state = state_of(object)
		settle(state, "Archivable")
		if state.values.Archivable == false then
			return nil
		end
		-- Now, as one that is copied too has to become its copy.
		for name, given in table.clone(state.told or NOTHING) do
			if given.Ref then
				settle(state, name)
			end
		end
		local made = create(state.class)
		local new = state_of(made)
		copies[object] = made
		new.name = state.name
		new.values = copy_of(state.values)
		new.told = state.told and table.clone(state.told)
		new.attributes = copy_of(state.attributes)
		new.told_attributes = state.told_attributes and table.clone(state.told_attributes)
		new.tags = copy_of(state.tags)
		if state.kept then
			new.kept = { source = state.kept.source }
		end
		for _, child in children_of(state) do
			local copied = clone(child, copies)
			if copied then
				state_of(copied).parent = made
				table.insert(own(new, "children"), copied)
			end
		end
		return made
	end

	function base.Clone(self: any): any
		local state = self_of(self, "Clone")
		local class = classes.class(state.class)
		if class and (class.service or class.name == "DataModel" or class.name == "Player") then
			missing.raise(`Cloning a {state.class}`, nil, 2)
		end
		local copies = {}
		local made = clone(self, copies)
		-- What pointed at one that was copied now points at the copy.
		for _, copied in copies do
			local values = state_of(copied).values
			for name, value in values do
				if copies[value] then
					values[name] = copies[value]
				end
			end
		end
		return made
	end

	-- The old names.
	base.children = base.GetChildren
	base.getChildren = base.GetChildren
	base.findFirstChild = base.FindFirstChild
	base.isDescendantOf = base.IsDescendantOf
	base.clone = base.Clone
	base.destroy = base.Destroy
	base.isA = base.IsA

	meta.__index = function(object: any, key: any): any
		local state = state_of(object)
		if key == "Name" then
			return state.name
		elseif key == "Parent" then
			return state.parent
		elseif key == "ClassName" then
			return state.class
		elseif type(key) ~= "string" then
			not_member(object, key)
		end
		local method = find_behavior(state.class, "methods", key)
		if method then
			return method
		end
		local get = find_behavior(state.class, "get", key)
		local told = state.told and state.told[key]
		-- One that is worked out may well follow from another.
		if told and not (get and told.Follows) then
			check_told(state, key, 2)
		end
		if get then
			return get(object)
		end
		local found = find_property(state.class, key)
		if found and found.access ~= "c" then
			local above = if found.name ~= key then find_behavior(state.class, "get", found.name) else nil
			return if above then above(object) else read_property(object, found, 2)
		end
		local member, class = find_member(state.class, key)
		if member == "event" then
			return event(object, key)
		elseif member == "method" then
			missing.raise(`{class}:{key}`, nil, 2)
		elseif member == "closed" then
			missing.raise(`{class}.{key}`, "only Roblox itself or plugins may use it", 2)
		elseif member == "callback" then
			error(`{key} is a callback member of {state.class}; you can only set the callback value, get is not available`, 0)
		end
		local child = find_child(state, key)
		if child then
			return child
		end
		not_member(object, key)
	end

	meta.__newindex = function(object: any, key: any, value: any)
		local state = state_of(object)
		if type(key) ~= "string" then
			not_member(object, key)
		end
		local found = find_property(state.class, key)
		if not found then
			local member, class = find_member(state.class, key)
			if member == "callback" then
				local set = find_behavior(state.class, "callback", key)
				if not set then
					missing.raise(`{class}.{key}`, nil, 2)
				end
				set(object, value)
				return
			elseif member == "closed" then
				missing.raise(`{class}.{key}`, "only Roblox itself or plugins may use it", 2)
			end
			not_member(object, key)
		elseif found.access == "r" then
			error(`Unable to assign property {key}. Property is read only`, 0)
		elseif found.access == "c" then
			missing.raise(`Setting {found.class}.{key}`, nil, 2)
		end
		local kept, wanted, said = property.convert(found.kind, found.stored, value)
		if said then
			clock.say(said)
		elseif wanted and found.kind == "Ref" then
			error(`invalid argument #3 (Instance expected, got {kind.typeof(value)})`, 2)
		elseif wanted then
			local is_sentence = string.sub(wanted, -1) == "."
			error(
				`Unable to assign property {key}. `
					.. if is_sentence then string.sub(wanted, 1, -2) else `{wanted} expected, got {kind.typeof(value)}`,
				0
			)
		end
		local name = found.name
		forget(state, name)
		if name == "Parent" then
			set_parent(object, kept)
		elseif name == "Name" then
			if state.name ~= kept then
				state.name = kept
				changed(object, "Name")
				if state.parent then
					wake(state.parent, object)
				end
			end
		else
			local set = find_behavior(state.class, "set", name)
			if set then
				set(object, kept)
				return
			end
			local before = state.values[name]
			if before == nil and found.kind ~= "Ref" then
				before = first_value(state, found)
			end
			if before ~= kept then
				own(state, "values")[name] = kept
				changed(object, name)
			end
		end
	end

	meta.__tostring = function(object: any): string
		return state_of(object).name
	end

	behaviors.Instance = { methods = base }

	-- What the global `Instance` is.
	instances.library = table.freeze({
		new = function(...: any): any
			local class, parent = ...
			if select("#", ...) == 0 then
				error("missing argument #1 to 'new' (string expected)", 2)
			end
			kind.check(class, "string", 1, "new")
			if creation.refused[class] then
				error(creation.refused[class], 0)
			end
			local found = classes.class(class)
			if not found then
				error(
					`Unable to create an Instance of type "{class}"\nIf Roblox has this class: bloodmoon test does not know it yet. Mock it, or run this spec in Roblox.`,
					0
				)
			elseif not found.creatable then
				error(`Unable to create an Instance of type "{class}"`, 0)
			end
			local object = create(class)
			if parent ~= nil then
				kind.check(parent, "Instance", 2, "new")
				object.Parent = parent
			end
			return object
		end,
		fromExisting = function()
			missing.raise("Instance.fromExisting", nil, 2)
		end,
	})

	-- For the other parts, not for programs.

	instances.create = create
	instances.event = event
	instances.fire = fire
	instances.is_instance = is_instance

	-- Adds to what a class can do. Two parts may both add to one class.
	function instances.define(class: string, behavior: Behavior)
		local known: any = behaviors[class] or {}
		behaviors[class] = known
		for _, field in { "methods", "get", "set", "guard", "opened", "callback" } do
			known[field] = known[field] or {}
			for name, value in (behavior :: any)[field] or {} do
				known[field][name] = value
			end
		end
		table.clear(found_before)
		known.begin = behavior.begin or known.begin
		known.arrived = behavior.arrived or known.arrived
		known.leaves = behavior.leaves or known.leaves
	end

	-- Puts a child where a program may not: a service into the DataModel.
	function instances.place(object: any, parent: any)
		set_parent(object, parent)
		state_of(object).locked = true
	end

	-- Gives an instance the children of these nodes, without telling anybody: a place is there before its scripts run.
	function instances.adopt(object: any, nodes: { any })
		local state = state_of(object)
		children_of(state)
		state.pending = { object = object, nodes = nodes }
	end

	-- The child that was made from a node.
	function instances.made_from(object: any, node: any): any
		for _, child in children_of(state_of(object)) do
			if state_of(child).node == node then
				return child
			end
		end
		return nil
	end

	instances.set_node = take
	instances.by_id = by_id

	-- The value of a property without its hooks, and what a program may not set.
	function instances.get(object: any, name: string): any
		local state = state_of(object)
		check_told(state, name, 2)
		return state.values[name]
	end

	function instances.set(object: any, name: string, value: any)
		local state = state_of(object)
		forget(state, name)
		if state.values[name] ~= value then
			own(state, "values")[name] = value
			changed(object, name)
		end
	end

	-- Without telling anybody: for one that several names stand for.
	function instances.set_quiet(object: any, name: string, value: any)
		forget(state_of(object), name)
		own(state_of(object), "values")[name] = value
	end

	-- `hears` says of an owner whether it counts.
	function instances.listeners(found: any, hears: ((any) -> boolean)?): number
		local functions, threads = signal.count(found, hears)
		return functions + threads
	end

	-- Fires only for the owners that `hears` takes.
	function instances.fire_for(found: any, hears: (any) -> boolean, ...: any)
		signal.fire_for(found, hears, ...)
	end

	-- `given` hears of every property that changes.
	function instances.watch(given: (object: any, name: string) -> ())
		watching = given
	end

	-- `given` hears when a program first asks for the signal of a property.
	function instances.watch_signals(given: (object: any, name: string) -> ())
		watching_signals = given
	end

	-- Not a copy, so not to be changed.
	function instances.children(object: any): { any }
		return children_of(state_of(object))
	end

	function instances.is_destroyed(object: any): boolean
		return state_of(object).destroyed
	end

	instances.changed = changed
	instances.in_game = in_game
	instances.destroy = destroy

	-- What one part keeps with an instance; a clone has it too when `key` is "source".
	function instances.kept(object: any): any
		local state = state_of(object)
		state.kept = state.kept or {}
		return state.kept
	end

	function instances.is_a(object: any, name: string): boolean
		return is_a(state_of(object), name)
	end

	-- The kind of a property a script can see and what a script may do with it, for tweens.
	function instances.kind_of(object: any, name: string): (string?, string?)
		local found = find_property(state_of(object).class, name)
		if found then
			return found.kind, found.access
		end
		return nil, nil
	end

	return instances
end
