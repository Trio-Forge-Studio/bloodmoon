-- Color3.

local value = require("./value")

local raw_of, expect, number, float = value.raw, value.expect, value.number, value.float

local C: any
local methods = {}

-- The three parts are held in one of Luau's vectors: 32 bits each.
local function color(r: number, g: number, b: number): any
	return value.new(C, vector.create(r, g, b))
end

local function to_hsv(raw: vector): (number, number, number)
	local r, g, b = raw.x, raw.y, raw.z
	local top, low = math.max(r, g, b), math.min(r, g, b)
	local range = top - low
	if range == 0 then
		return 0, 0, top
	end
	local hue
	if top == r then
		hue = (g - b) / range
	elseif top == g then
		hue = 2 + (b - r) / range
	else
		hue = 4 + (r - g) / range
	end
	return float((hue / 6) % 1), float(range / top), top
end

function methods.Lerp(self: any, goal: any, alpha: any): any
	local a, b = expect(self, C, "Color3", 1, "Lerp"), expect(goal, C, "Color3", 1, "Lerp")
	return value.new(C, a + (b - a) * number(alpha, 2, "Lerp"))
end
methods.lerp = methods.Lerp

function methods.ToHSV(self: any): (number, number, number)
	return to_hsv(expect(self, C, "Color3", 1, "ToHSV"))
end

function methods.ToHex(self: any): string
	local raw = expect(self, C, "Color3", 1, "ToHex")
	local function byte(part: number): number
		return math.clamp(math.round(part * 255), 0, 255)
	end
	return (string.format("%02x%02x%02x", byte(raw.x), byte(raw.y), byte(raw.z)))
end

local function red(raw: vector): number
	return raw.x
end
local function green(raw: vector): number
	return raw.y
end
local function blue(raw: vector): number
	return raw.z
end

C = value.define("Color3", {
	get = { R = red, G = green, B = blue, r = red, g = green, b = blue },
	methods = methods,
	absent = "GetLuminance GetContrastRatio GetContrastingColor",
	tostring = function(raw: vector): string
		-- What Studio's Windows writes for the NaN of 0 / 0.
		-- As Windows writes it, wherever this runs.
		return (string.gsub(string.format("%.6g, %.6g, %.6g", raw.x, raw.y, raw.z), "%-nan%(?%a*%)?", "-nan(ind)"))
	end,
})
C.__eq = function(a: any, b: any): boolean
	return raw_of(a) == raw_of(b)
end

local function from_hsv(hue: number, saturation: number, bright: number): any
	local sector = (hue % 1) * 6
	local whole = math.floor(sector)
	local part = sector - whole
	local low = bright * (1 - saturation)
	local down = bright * (1 - saturation * part)
	local up = bright * (1 - saturation * (1 - part))
	if whole == 0 then
		return color(bright, up, low)
	elseif whole == 1 then
		return color(down, bright, low)
	elseif whole == 2 then
		return color(low, bright, up)
	elseif whole == 3 then
		return color(low, down, bright)
	elseif whole == 4 then
		return color(up, low, bright)
	end
	return color(bright, low, down)
end

local function from_hex(hex: any): any
	if type(hex) ~= "string" then
		error(`invalid argument #1 to 'fromHex' (string expected, got {typeof(hex)})`, 2)
	end
	local digits = string.gsub(hex, "^#", "")
	if #digits == 3 then
		digits = string.gsub(digits, ".", "%0%0")
	end
	local r, g, b = string.match(digits, "^(%x%x)(%x%x)(%x%x)$")
	if not r then
		error("Unable to convert characters to hex value", 0)
	end
	local function part(two: any): number
		return (tonumber(two, 16) :: number) / 255
	end
	return color(part(r), part(g), part(b))
end

return {
	C = C,
	Color3 = value.library("Color3", {
		new = function(r: any, g: any, b: any): any
			return color(number(r, 1, "new"), number(g, 2, "new"), number(b, 3, "new"))
		end,
		fromRGB = function(r: any, g: any, b: any): any
			return color(
				number(r, 1, "fromRGB") / 255,
				number(g, 2, "fromRGB") / 255,
				number(b, 3, "fromRGB") / 255
			)
		end,
		fromHSV = function(h: any, s: any, v: any): any
			return from_hsv(number(h, 1, "fromHSV"), number(s, 2, "fromHSV"), number(v, 3, "fromHSV"))
		end,
		fromHex = from_hex,
		toHSV = function(given: any): (number, number, number)
			return to_hsv(expect(given, C, "Color3", 1, "toHSV"))
		end,
	}),
}
