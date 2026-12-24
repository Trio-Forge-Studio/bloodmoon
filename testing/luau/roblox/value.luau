-- What the small data types share: `Vector2`, `Color3`, `UDim`, ... Each is a table with one hidden field, so that every
-- reading and every assignment goes through here and can fail as Roblox fails.

local kind = require("./kind")
local missing = require("./missing")

local RAW = {}
local value = { RAW = RAW }

export type Definition = {
	-- Properties: given the hidden field.
	get: { [string]: (any) -> any },
	-- Called with the value itself.
	methods: { [string]: (...any) -> ...any }?,
	-- What Roblox has and we do not: names with a space between.
	absent: string?,
	tostring: (any) -> string,
	lua_type: string?,
}

function value.define(name: string, given: Definition): any
	local get, methods, lua_type = given.get, given.methods or {}, given.lua_type
	local absent = {}
	for word in string.gmatch(given.absent or "", "%S+") do
		absent[word] = true
	end
	local meta: any = kind.define(name, {}, given.lua_type)
	meta.__index = function(self: any, key: any): any
		local found = get[key]
		if found then
			return found(rawget(self, RAW))
		elseif methods[key] then
			return methods[key]
		elseif absent[key] then
			missing.raise(`{name}.{key}`, nil, 2)
		end
		error(`{tostring(key)} is not a valid member of {name}`, 0)
	end
	meta.__newindex = function(_, key: any)
		error(
			if lua_type == "vector"
				then `{tostring(key)} cannot be assigned to`
				else `{tostring(key)} member of {name} is read-only and cannot be assigned to`,
			0
		)
	end
	meta.__lt = function(a: any, b: any): never
		error(`attempt to compare {kind.typeof(a)} < {kind.typeof(b)}`, 2)
	end
	meta.__le = function(a: any, b: any): never
		error(`attempt to compare {kind.typeof(a)} <= {kind.typeof(b)}`, 2)
	end
	meta.__tostring = function(self: any): string
		return given.tostring(rawget(self, RAW))
	end
	return meta
end

function value.new(meta: any, raw: any): any
	return setmetatable({ [RAW] = raw }, meta)
end

function value.raw(object: any): any
	return rawget(object, RAW)
end

-- The global itself: `Vector2.new`. A name that Roblox does not have is nil there, one that we lack raises.
function value.library(name: string, members: any, absent: string?): any
	local lacks = {}
	for word in string.gmatch(absent or "", "%S+") do
		lacks[word] = true
	end
	return table.freeze(setmetatable(members, {
		__index = function(_, key: any): any
			if lacks[key] then
				missing.raise(`{name}.{key}`, nil, 2)
			end
			return nil
		end,
	}))
end

-- Roblox keeps components in 32 bits. Luau's own vectors do too, which makes them the quickest way to round.
function value.float(number: number): number
	return vector.create(number, 0, 0).x
end

-- An argument that must be a number; nothing is 0 or `default`. A text that is a number counts, as everywhere in Lua.
function value.number(given: any, position: number, called: string, default: number?): number
	if type(given) == "number" then
		return given
	elseif given == nil then
		return default or 0
	end
	local number = if type(given) == "string" then tonumber(given) else nil
	if number == nil then
		error(`invalid argument #{position} to '{called}' (number expected, got {kind.typeof(given)})`, 3)
	end
	return number
end

function value.is(given: any, meta: any): boolean
	return type(given) == "table" and getmetatable(given) == meta
end

-- For an operator or a method: the other side must be of this type.
function value.expect(given: any, meta: any, name: string, position: number, called: string?, level: number?): any
	if type(given) ~= "table" or getmetatable(given) ~= meta then
		local where = if called then ` to '{called}'` else ""
		error(`invalid argument #{position}{where} ({name} expected, got {kind.typeof(given)})`, level or 3)
	end
	return rawget(given, RAW)
end

-- A 32-bit number as Roblox writes it in most types: nine digits are enough to read the same one back.
function value.text(number: number): string
	return if number ~= number then "NAN" else (string.format("%.9g", number))
end

-- As ranges, sequences and TweenInfo write it.
function value.short(number: number): string
	return if number ~= number then "NAN" else (string.format("%g", number))
end

return value
