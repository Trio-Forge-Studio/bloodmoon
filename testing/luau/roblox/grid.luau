-- Vector2int16, Vector3int16 and Region3int16: vectors of whole numbers of 16 bits.

local kind = require("./kind")
local missing = require("./missing")
local value = require("./value")

local new, raw_of, is, expect, number = value.new, value.raw, value.is, value.expect, value.number

-- What does not fit goes around: 32768 is -32768.
local function int16(given: number): number
	local whole = (math.floor(given) + 32768) % 65536 - 32768
	-- Neither NaN nor an endless one is a whole number.
	return if whole == whole then whole else 0
end

-- As the documentation has it: two vectors round down when they are divided, a vector and a number round to zero.
local function to_zero(given: number): number
	return if given < 0 then math.ceil(given) else math.floor(given)
end

-- The type with these parts, and what makes one.
local function vector(name: string, parts: { string }): (any, (...number) -> any)
	local get: any = {}
	for at, part in parts do
		get[part] = function(raw: { number }): number
			return raw[at]
		end
		get[string.lower(part)] = get[part]
	end
	local meta: any = value.define(name, {
		get = get,
		tostring = function(raw: { number }): string
			return table.concat(raw, ", ")
		end,
	})

	local function make(...: number): any
		local raw = table.create(#parts, 0)
		for at = 1, #parts do
			raw[at] = int16((select(at, ...)))
		end
		return new(meta, raw)
	end

	-- `work` for each part, `other` being a number for all or the raw of a vector.
	local function each(a: { number }, other: any, work: (number, number) -> number): any
		local raw = {}
		for at, one in a do
			raw[at] = int16(work(one, if type(other) == "number" then other else other[at]))
		end
		return new(meta, raw)
	end

	meta.__eq = function(a: any, b: any): boolean
		local left, right = raw_of(a), raw_of(b)
		for at, one in left do
			if one ~= right[at] then
				return false
			end
		end
		return true
	end
	meta.__add = function(a: any, b: any): any
		return each(expect(a, meta, name, 1), expect(b, meta, name, 2), function(x, y)
			return x + y
		end)
	end
	meta.__sub = function(a: any, b: any): any
		return each(expect(a, meta, name, 1), expect(b, meta, name, 2), function(x, y)
			return x - y
		end)
	end
	meta.__mul = function(a: any, b: any): any
		if type(a) == "number" then
			a, b = b, a
		end
		local other = if type(b) == "number" then b else expect(b, meta, name, 2)
		return each(expect(a, meta, name, 1), other, function(x, y)
			return to_zero(x * y)
		end)
	end
	meta.__div = function(a: any, b: any): any
		local left = expect(a, meta, name, 1)
		local other = if type(b) == "number" then b else expect(b, meta, name, 2)
		return each(left, other, function(x, y)
			if y == 0 then
				missing.raise(`Dividing a {name} by 0`, "what comes of it is not documented", 4)
			end
			return if type(b) == "number" then to_zero(x / y) else math.floor(x / y)
		end)
	end
	return meta, make
end

local V2, make2 = vector("Vector2int16", { "X", "Y" })
local V3, make3 = vector("Vector3int16", { "X", "Y", "Z" })

local R: any = value.define("Region3int16", {
	get = {
		Min = function(raw: any): any
			return raw.min
		end,
		Max = function(raw: any): any
			return raw.max
		end,
	},
	tostring = function(raw: any): string
		return `{raw.min}; {raw.max}`
	end,
})
R.__eq = function(a: any, b: any): boolean
	return raw_of(a).min == raw_of(b).min and raw_of(a).max == raw_of(b).max
end

local function corner(given: any, position: number): any
	if given == nil then
		return make3(0, 0, 0)
	elseif not is(given, V3) then
		error(`invalid argument #{position} to 'new' (Vector3int16 expected, got {kind.typeof(given)})`, 3)
	end
	return given
end

return {
	Vector2int16 = value.library("Vector2int16", {
		new = function(x: any, y: any): any
			return make2(number(x, 1, "new"), number(y, 2, "new"))
		end,
	}),
	Vector3int16 = value.library("Vector3int16", {
		new = function(x: any, y: any, z: any): any
			return make3(number(x, 1, "new"), number(y, 2, "new"), number(z, 3, "new"))
		end,
	}),
	Region3int16 = value.library("Region3int16", {
		new = function(min: any, max: any): any
			return new(R, { min = corner(min, 1), max = corner(max, 2) })
		end,
	}),
}
