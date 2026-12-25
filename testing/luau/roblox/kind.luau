-- What a stand-in is for `typeof` and `type`. A stand-in is a table whose metatable is listed here: a program
-- that asks must not see a table, or it would copy it or walk through it.

-- Weak, as each world has a metatable of its own for its instances, and must go with all it has when the run is done with it.
local kinds: { [any]: { name: string, type: string } } = setmetatable({}, { __mode = "k" }) :: any
local kind = {}

-- `lua_type` is what `type` gives: "userdata", but "vector" for Vector3.
function kind.define(name: string, meta: any, lua_type: string?): any
	kinds[meta] = { name = name, type = lua_type or "userdata" }
	-- Roblox's values cannot be walked or measured.
	meta.__iter = function(): never
		error(`attempt to iterate over a {name} value`, 2)
	end
	meta.__len = function(): never
		error(`attempt to get length of a {name} value`, 2)
	end
	return meta
end

local function find(value: any)
	if type(value) ~= "table" then
		return nil
	end
	local meta = getmetatable(value)
	return if meta == nil then nil else kinds[meta]
end

function kind.typeof(value: any): string
	local found = find(value)
	return if found then found.name else typeof(value)
end

function kind.type(value: any): string
	local found = find(value)
	return if found then found.type else type(value)
end

function kind.getmetatable(value: any): any
	return if find(value) then "The metatable is locked" else getmetatable(value)
end

-- For messages: "number expected, got nil".
function kind.check(value: any, expected: string, position: number, called: string, level: number?)
	local found = kind.typeof(value)
	if found ~= expected then
		error(`invalid argument #{position} to '{called}' ({expected} expected, got {found})`, (level or 1) + 2)
	end
end

-- The same for a method of an instance: what is missing is told in other words, and without a place.
function kind.argument(value: any, expected: string, position: number, called: string, level: number?)
	if value == nil then
		error(`Argument {position} missing or nil`, 0)
	end
	kind.check(value, expected, position, called, (level or 1) + 1)
end

-- For a method called with a point in place of the colon.
function kind.itself(value: any, called: string)
	if kind.typeof(value) ~= "Instance" then
		error(`Expected ':' not '.' calling member function {called}`, 0)
	end
end

return kind
