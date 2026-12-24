-- Rect, NumberRange, and the two sequences with their keypoints.

local color = require("./color")
local value = require("./value")
local vectors = require("./vector")

local new, raw_of, expect, number, float, short =
	value.new, value.raw, value.expect, value.number, value.float, value.short

-- A property that is a field of the hidden table.
local function field(name: string): (any) -> any
	return function(raw: any): any
		return raw[name]
	end
end

local function same_fields(names: { string }): (any, any) -> boolean
	return function(a: any, b: any): boolean
		local left, right = raw_of(a), raw_of(b)
		for _, name in names do
			if left[name] ~= right[name] then
				return false
			end
		end
		return true
	end
end

-- Rect --------------------------------------------------------------------------------------------------------------

local R: any = value.define("Rect", {
	get = {
		Min = field("min"),
		Max = field("max"),
		Width = function(raw: any): number
			return (raw.max - raw.min).X
		end,
		Height = function(raw: any): number
			return (raw.max - raw.min).Y
		end,
	},
	tostring = function(raw: any): string
		return `{raw.min}, {raw.max}`
	end,
})
R.__eq = same_fields({ "min", "max" })

local Rect = value.library("Rect", {
	new = function(a: any, b: any, c: any, d: any): any
		local one, other
		if value.is(a, vectors.V2) or value.is(b, vectors.V2) then
			expect(a, vectors.V2, "Vector2", 1, "new")
			expect(b, vectors.V2, "Vector2", 2, "new")
			one, other = a, b
		else
			one = vectors.Vector2.new(number(a, 1, "new"), number(b, 2, "new"))
			other = vectors.Vector2.new(number(c, 3, "new"), number(d, 4, "new"))
		end
		return new(R, { min = one:Min(other), max = one:Max(other) })
	end,
})

-- NumberRange ---------------------------------------------------------------------------------------------------------

local N: any = value.define("NumberRange", {
	get = { Min = field("min"), Max = field("max") },
	tostring = function(raw: any): string
		return `{short(raw.min)} {short(raw.max)} `
	end,
})
N.__eq = same_fields({ "min", "max" })

local NumberRange = value.library("NumberRange", {
	new = function(low: any, high: any): any
		if low == nil then
			error("invalid argument #1 to 'new' (number expected, got nil)", 2)
		end
		local min = float(number(low, 1, "new"))
		local max = if high == nil then min else float(number(high, 2, "new"))
		if min > max then
			error("NumberRange: invalid range", 0)
		end
		return new(N, { min = min, max = max })
	end,
})

-- Keypoints -------------------------------------------------------------------------------------------------------------

local NK: any = value.define("NumberSequenceKeypoint", {
	get = { Time = field("time"), Value = field("value"), Envelope = field("envelope") },
	tostring = function(raw: any): string
		return `{short(raw.time)} {short(raw.value)} {short(raw.envelope)} `
	end,
})
NK.__eq = same_fields({ "time", "value", "envelope" })

local function number_keypoint(time: number, at: number, envelope: number): any
	return new(NK, { time = float(time), value = float(at), envelope = float(envelope) })
end

local CK: any = value.define("ColorSequenceKeypoint", {
	get = { Time = field("time"), Value = field("value") },
	tostring = function(raw: any): string
		local c = raw.value
		return `{short(raw.time)} {short(c.R)} {short(c.G)} {short(c.B)} 0 `
	end,
})
CK.__eq = same_fields({ "time", "value" })

local function color_keypoint(time: number, at: any): any
	return new(CK, { time = float(time), value = at })
end

-- Sequences ---------------------------------------------------------------------------------------------------------------

-- Roblox takes 20 keypoints at most, the first at 0, the last at 1, none before the one it follows.
local function check(points: { any }, meta: any, name: string)
	if #points < 2 then
		error(`{name}: requires at least 2 keypoints`, 0)
	elseif #points > 20 then
		error(`{name}.new(): table is too long.`, 0)
	end
	local last = 0
	for at, point in points do
		local time = expect(point, meta, `{name}Keypoint`, at, "new").time
		if at == 1 and time ~= 0 then
			error(`{name} must start at time=0.0`, 0)
		elseif time < last then
			error(`{name}: all keypoints must be ordered by time`, 0)
		end
		last = time
	end
	if last ~= 1 then
		error(`{name} must end at time=1.0`, 0)
	end
end

local function sequence(name: string): any
	local meta = value.define(name, {
		get = {
			-- A copy: a program may change the table it gets.
			Keypoints = function(raw: any): { any }
				return table.clone(raw)
			end,
		},
		tostring = function(raw: any): string
			local all = ""
			for _, point in raw do
				all ..= tostring(point)
			end
			return all
		end,
	})
	meta.__eq = function(a: any, b: any): boolean
		local left, right = raw_of(a), raw_of(b)
		if #left ~= #right then
			return false
		end
		for at, point in left do
			if point ~= right[at] then
				return false
			end
		end
		return true
	end
	return meta
end

local NS, CS = sequence("NumberSequence"), sequence("ColorSequence")

return {
	Rect = Rect,
	NumberRange = NumberRange,
	NumberSequenceKeypoint = value.library("NumberSequenceKeypoint", {
		new = function(time: any, at: any, envelope: any): any
			return number_keypoint(number(time, 1, "new"), number(at, 2, "new"), number(envelope, 3, "new"))
		end,
	}),
	ColorSequenceKeypoint = value.library("ColorSequenceKeypoint", {
		new = function(time: any, at: any): any
			expect(at, color.C, "Color3", 2, "new")
			return color_keypoint(number(time, 1, "new"), at)
		end,
	}),
	NumberSequence = value.library("NumberSequence", {
		new = function(from: any, to: any): any
			if type(from) == "table" and getmetatable(from) == nil then
				check(from, NK, "NumberSequence")
				return new(NS, table.clone(from))
			elseif from == nil then
				error("invalid argument #1 to 'new' (number expected, got nil)", 2)
			end
			local first = number(from, 1, "new")
			local last = if to == nil then first else number(to, 2, "new")
			return new(NS, { number_keypoint(0, first, 0), number_keypoint(1, last, 0) })
		end,
	}),
	ColorSequence = value.library("ColorSequence", {
		new = function(from: any, to: any): any
			if type(from) == "table" and getmetatable(from) == nil then
				check(from, CK, "ColorSequence")
				return new(CS, table.clone(from))
			end
			expect(from, color.C, "Color3", 1, "new")
			if to ~= nil then
				expect(to, color.C, "Color3", 2, "new")
			end
			return new(CS, { color_keypoint(0, from), color_keypoint(1, if to == nil then from else to) })
		end,
	}),
}
