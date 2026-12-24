-- Instances: the tree, names, parents, and the signals that tell of changes.
-- What one class has more is its behavior, given with `define` by the part that knows it.

local kind = require("./kind")
local missing = require("./missing")
local signal = require("./signal")

local STATE = {}
-- Roblox warns of a `WaitForChild` without a time limit after this long.
local LONG_WAIT = 5

export type Behavior = {
	-- Called as methods; the first argument is the instance, already checked.
	methods: { [string]: (...any) -> ...any }?,
	-- A property that is worked out when it is read.
	get: { [string]: (any) -> any }?,
	-- Called when one of the class is made.
	begin: ((any) -> ())?,
	-- Called when somebody connects to the event; may raise.
	guard: { [string]: () -> () }?,
}

-- parts: classes(name), members(class, name), clock, is_deferred(), warn(text)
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

	-- The first argument of a method: `part.Destroy()` in place of `part:Destroy()` has none.
	local function self_of(value: any, method: string): any
		if not is_instance(value) then
			error(`Expected ':' not '.' calling member function {method}`, 3)
		end
		return state_of(value)
	end

	-- Walks a class and those above it.
	local function each_class(name: string): () -> any
		local at: string? = name
		return function()
			if at == nil then
				return nil
			end
			local class = classes(at)
			-- A class of the project that we do not know still is an Instance.
			if class == nil then
				class = { name = at, superclass = "Instance", properties = {}, partial = true, unknown = true }
			end
			at = class.superclass
			return class
		end
	end

	local function find_behavior(class: string, field: string, name: string): any
		for above in each_class(class) do
			local behavior: any = behaviors[above.name]
			if behavior and behavior[field] and behavior[field][name] then
				return behavior[field][name]
			end
		end
		return nil
	end

	local function find_property(class: string, name: string): any
		for above in each_class(class) do
			if above.properties[name] then
				return above.properties[name]
			end
		end
		return nil
	end

	local function find_member(class: string, name: string): (string?, string?)
		for above in each_class(class) do
			local found = members(above.name, name)
			if found then
				return found, above.name
			end
		end
		return nil, nil
	end

	local function is_a(state: any, name: string): boolean
		for class in each_class(state.class) do
			if class.name == name then
				return true
			elseif class.unknown and name ~= "Instance" then
				missing.raise(`The class {class.name}`, `so IsA("{name}") cannot be answered`, 3)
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
		for _, child in state.children do
			if state_of(child).name == name then
				return child
			end
		end
		return nil
	end

	-- In the order of the tree: a child, then what is in it, then the next child.
	local function each_descendant(state: any, visit: (any) -> boolean?): boolean
		for _, child in table.clone(state.children) do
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
			found = signal.new(name, clock, parts.is_deferred, find_behavior(state.class, "guard", name), label)
			state.signals[name] = found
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

	local function changed(object: any, name: string)
		local signals = state_of(object).property_signals
		if signals[name] then
			signal.fire(signals[name])
		end
		fire(object, "Changed", name)
	end

	local function not_member(object: any, name: any, level: number): never
		local state = state_of(object)
		local text = `{tostring(name)} is not a valid member of {state.class} "{full_name(object)}"`
		local class = classes(state.class)
		if class == nil or class.partial then
			-- Our table is not whole. Do not say that Roblox lacks it when we only do not know.
			text ..= `\nIf Roblox has it: bloodmoon test does not know it yet. Mock it, or run this spec in Roblox.`
		end
		error(text, level + 1)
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

	local function set_parent(object: any, parent: any, level: number)
		local state = state_of(object)
		local old = state.parent
		if state.locked then
			local before = if old then state_of(old).name else "NULL"
			local after = if parent then state_of(parent).name else "NULL"
			error(
				`The Parent property of {state.name} is locked, current parent: {before}, new parent {after}`,
				level + 1
			)
		elseif old == parent then
			return
		elseif parent == object then
			error(`Attempt to set {full_name(object)} as its own parent`, level + 1)
		end
		local above = parent
		while above do
			if above == object then
				error(
					`Attempt to set parent of {full_name(object)} to {full_name(parent)} would result in circular reference`,
					level + 1
				)
			end
			above = state_of(above).parent
		end

		local moved = { object }
		each_descendant(state, function(child)
			table.insert(moved, child)
			return false
		end)
		if old then
			above = old
			while above do
				if state_of(above).signals.DescendantRemoving then
					for _, one in moved do
						fire(above, "DescendantRemoving", one)
					end
				end
				above = state_of(above).parent
			end
			local list = state_of(old).children
			local at = table.find(list, object)
			if at then
				table.remove(list, at)
			end
		end
		state.parent = parent
		if parent then
			table.insert(state_of(parent).children, object)
		end
		if old then
			fire(old, "ChildRemoved", object)
		end
		-- A handler may have moved it again: then the rest was told already.
		if parent and state.parent == parent then
			fire(parent, "ChildAdded", object)
			above = parent
			while above do
				if state_of(above).signals.DescendantAdded then
					for _, one in moved do
						fire(above, "DescendantAdded", one)
					end
				end
				above = state_of(above).parent
			end
		end
		for _, one in moved do
			fire(one, "AncestryChanged", object, parent)
		end
		changed(object, "Parent")
		if parent and state.parent == parent then
			wake(parent, object)
		end
	end

	local function create(class: string): any
		local object = setmetatable({}, meta)
		rawset(object, STATE, {
			class = class,
			name = class,
			parent = nil,
			children = {},
			values = {},
			signals = {},
			property_signals = {},
			attributes = {},
			attribute_signals = {},
			tags = {},
			locked = false,
			destroyed = false,
		})
		for above in each_class(class) do
			local behavior = behaviors[above.name]
			if behavior and behavior.begin then
				behavior.begin(object)
			end
		end
		return object
	end

	local function destroy(object: any)
		local state = state_of(object)
		if state.destroyed then
			return
		end
		fire(object, "Destroying")
		if not state.locked then
			set_parent(object, nil, 1)
			state.locked = true
		end
		state.destroyed = true
		for _, group in { state.signals, state.property_signals, state.attribute_signals } do
			for _, one in group do
				signal.disconnect_all(one)
			end
		end
		for _, child in table.clone(state.children) do
			destroy(child)
		end
	end

	local base: { [string]: (...any) -> ...any } = {}

	function base.Destroy(self: any)
		local state = self_of(self, "Destroy")
		if state.locked and not state.destroyed then
			error(`The Parent property of {state.name} is locked, current parent: Game, new parent NULL`, 2)
		end
		destroy(self)
	end

	function base.ClearAllChildren(self: any)
		for _, child in table.clone(self_of(self, "ClearAllChildren").children) do
			destroy(child)
		end
	end

	function base.IsA(self: any, name: any): boolean
		local state = self_of(self, "IsA")
		kind.check(name, "string", 1, "IsA")
		return is_a(state, name)
	end

	function base.GetFullName(self: any): string
		self_of(self, "GetFullName")
		return full_name(self)
	end

	function base.GetChildren(self: any): { any }
		return table.clone(self_of(self, "GetChildren").children)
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
		for _, child in state.children do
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
		kind.check(value, "string", 1, method, 2)
		return value
	end

	function base.FindFirstChild(self: any, name: any, recursive: any): any
		local state = self_of(self, "FindFirstChild")
		local text = text_of(name, "FindFirstChild")
		return search(state, recursive, function(child)
			return child.name == text
		end)
	end

	function base.FindFirstDescendant(self: any, name: any): any
		local state = self_of(self, "FindFirstDescendant")
		local text = text_of(name, "FindFirstDescendant")
		return search(state, true, function(child)
			return child.name == text
		end)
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
		kind.check(other, "Instance", 1, "IsAncestorOf")
		return is_above(self, other)
	end

	function base.IsDescendantOf(self: any, other: any): boolean
		self_of(self, "IsDescendantOf")
		kind.check(other, "Instance", 1, "IsDescendantOf")
		return is_above(other, self)
	end

	function base.WaitForChild(self: any, name: any, limit: any): any
		local state = self_of(self, "WaitForChild")
		local text = text_of(name, "WaitForChild")
		if limit ~= nil then
			kind.check(limit, "number", 2, "WaitForChild")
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
		clock.sleeps(label)
		return coroutine.yield()
	end

	function base.GetPropertyChangedSignal(self: any, name: any): any
		local state = self_of(self, "GetPropertyChangedSignal")
		kind.check(name, "string", 1, "GetPropertyChangedSignal")
		if not find_property(state.class, name) and not find_behavior(state.class, "get", name) then
			local class = classes(state.class)
			if class and not class.partial then
				error(`{name} is not a valid property name.`, 2)
			end
			missing.raise(`The property {state.class}.{name}`, nil, 2)
		end
		local found = state.property_signals[name]
		if not found then
			found = signal.new(name, clock, parts.is_deferred, nil, `{full_name(self)}:GetPropertyChangedSignal("{name}")`)
			state.property_signals[name] = found
		end
		return found
	end

	meta.__index = function(object: any, key: any): any
		local state = state_of(object)
		if key == "Name" then
			return state.name
		elseif key == "Parent" then
			return state.parent
		elseif key == "ClassName" then
			return state.class
		elseif type(key) ~= "string" then
			not_member(object, key, 2)
		end
		local method = find_behavior(state.class, "methods", key)
		if method then
			return method
		end
		local get = find_behavior(state.class, "get", key)
		if get then
			return get(object)
		end
		local property = find_property(state.class, key)
		if property then
			local value = state.values[key]
			return if value == nil then property.default else value
		end
		local member, class = find_member(state.class, key)
		if member == "event" then
			return event(object, key)
		elseif member == "method" then
			missing.raise(`{class}:{key}`, nil, 2)
		elseif member == "callback" then
			error(`{key} is a callback member of {state.class}; you can only set the callback value, get is not available`, 2)
		end
		local child = find_child(state, key)
		if child then
			return child
		end
		not_member(object, key, 2)
	end

	-- The types that `typeof` names otherwise than the property's own type.
	local function fits(value: any, wanted: string): boolean
		return kind.typeof(value) == wanted or (value == nil and wanted == "Instance")
	end

	meta.__newindex = function(object: any, key: any, value: any)
		local state = state_of(object)
		local property = if type(key) == "string" then find_property(state.class, key) else nil
		if not property then
			local member = if type(key) == "string" then find_member(state.class, key) else nil
			if member then
				error(`{key} cannot be assigned to`, 2)
			end
			not_member(object, key, 2)
		elseif property.read_only then
			error(`Unable to assign property {key}. Property is read only`, 2)
		elseif property.type == "string" and type(value) == "number" then
			value = tostring(value)
		end
		if not fits(value, property.type) then
			error(`Unable to assign property {key}. {property.type} expected, got {kind.typeof(value)}`, 2)
		end
		if key == "Parent" then
			set_parent(object, value, 2)
		elseif key == "Name" then
			if state.name ~= value then
				state.name = value
				changed(object, "Name")
				if state.parent then
					wake(state.parent, object)
				end
			end
		elseif object[key] ~= value then
			state.values[key] = value
			changed(object, key)
		end
	end

	meta.__tostring = function(object: any): string
		return state_of(object).name
	end

	behaviors.Instance = { methods = base }

	-- What the global `Instance` is.
	instances.library = table.freeze({
		new = function(class: any, parent: any): any
			kind.check(class, "string", 1, "new")
			local found = classes(class)
			if not found then
				error(
					`Unable to create an Instance of type "{class}"\nIf Roblox has this class: bloodmoon test does not know it yet. Mock it, or run this spec in Roblox.`,
					2
				)
			elseif not found.creatable then
				error(`Unable to create an Instance of type "{class}"`, 2)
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
		for _, field in { "methods", "get", "guard" } do
			known[field] = known[field] or {}
			for name, value in (behavior :: any)[field] or {} do
				known[field][name] = value
			end
		end
		known.begin = behavior.begin or known.begin
	end

	-- Puts a child where a program may not: a service into the DataModel.
	function instances.place(object: any, parent: any)
		set_parent(object, parent, 1)
		state_of(object).locked = true
	end

	-- A value a program cannot see or set.
	function instances.get(object: any, key: any): any
		return state_of(object).values[key]
	end

	function instances.set(object: any, key: any, value: any)
		state_of(object).values[key] = value
	end

	return instances
end
