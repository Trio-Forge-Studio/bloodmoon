-- UDim and UDim2.

local value = require("./value")

local new, raw_of, expect, number, float, text = value.new, value.raw, value.expect, value.number, value.float, value.text

-- The offset is a whole number of 32 bits. A fraction is cut off, but `Lerp` rounds.
local function whole(given: number): number
	if given ~= given then
		return 0
	end
	local cut = if given < 0 then math.ceil(given) else math.floor(given)
	-- `+ 0` makes 0 of -0.
	return math.clamp(cut, -2147483648, 2147483647) + 0
end

type Raw = { scale: number, offset: number }

local U: any = value.define("UDim", {
	get = {
		Scale = function(raw: Raw)
			return raw.scale
		end,
		Offset = function(raw: Raw)
			return raw.offset
		end,
	},
	tostring = function(raw: Raw): string
		return `{text(raw.scale)}, {raw.offset}`
	end,
})

local function udim(scale: number, offset: number): any
	return new(U, { scale = float(scale), offset = whole(offset) })
end

local function add(a: Raw, b: Raw, sign: number): any
	return udim(a.scale + b.scale * sign, a.offset + b.offset * sign)
end

local function same(a: Raw, b: Raw): boolean
	return a.scale == b.scale and a.offset == b.offset
end

U.__eq = function(a: any, b: any): boolean
	return same(raw_of(a), raw_of(b))
end
U.__add = function(a: any, b: any): any
	return add(expect(a, U, "UDim", 1), expect(b, U, "UDim", 2), 1)
end
U.__sub = function(a: any, b: any): any
	return add(expect(a, U, "UDim", 1), expect(b, U, "UDim", 2), -1)
end

local function get_x(raw: any): any
	return raw.x
end
local function get_y(raw: any): any
	return raw.y
end

local U2: any
local methods = {}

local function udim2(x: any, y: any): any
	return new(U2, { x = x, y = y })
end

function methods.Lerp(self: any, goal: any, alpha: any): any
	local a, b = expect(self, U2, "UDim2", 1, "Lerp"), expect(goal, U2, "UDim2", 1, "Lerp")
	local part = number(alpha, 2, "Lerp")
	local function between(from: Raw, to: Raw): any
		return udim(
			from.scale + (to.scale - from.scale) * part,
			math.round(from.offset + (to.offset - from.offset) * part)
		)
	end
	return udim2(between(raw_of(a.x), raw_of(b.x)), between(raw_of(a.y), raw_of(b.y)))
end
methods.lerp = methods.Lerp

U2 = value.define("UDim2", {
	get = { X = get_x, Y = get_y, Width = get_x, Height = get_y },
	methods = methods,
	tostring = function(raw: any): string
		return `\{{raw.x}}, \{{raw.y}}`
	end,
})
U2.__eq = function(a: any, b: any): boolean
	local left, right = raw_of(a), raw_of(b)
	return left.x == right.x and left.y == right.y
end
U2.__add = function(a: any, b: any): any
	local left, right = expect(a, U2, "UDim2", 1), expect(b, U2, "UDim2", 2)
	return udim2(left.x + right.x, left.y + right.y)
end
U2.__sub = function(a: any, b: any): any
	local left, right = expect(a, U2, "UDim2", 1), expect(b, U2, "UDim2", 2)
	return udim2(left.x - right.x, left.y - right.y)
end

return {
	UDim = value.library("UDim", {
		new = function(scale: any, offset: any): any
			return udim(number(scale, 1, "new"), number(offset, 2, "new"))
		end,
	}),
	UDim2 = value.library("UDim2", {
		new = function(a: any, b: any, c: any, d: any): any
			if value.is(a, U) or value.is(b, U) then
				expect(a, U, "UDim", 1, "new")
				expect(b, U, "UDim", 2, "new")
				return udim2(a, b)
			end
			return udim2(
				udim(number(a, 1, "new"), number(b, 2, "new")),
				udim(number(c, 3, "new"), number(d, 4, "new"))
			)
		end,
		fromScale = function(x: any, y: any): any
			return udim2(udim(number(x, 1, "fromScale"), 0), udim(number(y, 2, "fromScale"), 0))
		end,
		fromOffset = function(x: any, y: any): any
			return udim2(udim(0, number(x, 1, "fromOffset")), udim(0, number(y, 2, "fromOffset")))
		end,
	}),
}
