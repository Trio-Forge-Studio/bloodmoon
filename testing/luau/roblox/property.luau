-- The values of properties: what Roblox takes for each kind, and its defaults, which the database has as JSON.

local cframe = require("./cframe")
local colors = require("./color")
local enum = require("./enum")
local font = require("./font")
local kind = require("./kind")
local missing = require("./missing")
local ranges = require("./range")
local udims = require("./udim")
local value = require("./value")
local vectors = require("./vector")

local property = {}

local Vector2, Vector3, Color3 = vectors.Vector2, vectors.Vector3, colors.Color3
local UDim, UDim2 = udims.UDim, udims.UDim2

-- The kinds whose name is what `typeof` gives.
local SAME = {}
for name in
	string.gmatch("CFrame Color3 ColorSequence Font NumberRange NumberSequence Rect UDim UDim2 Vector2 Vector3", "%S+")
do
	SAME[name] = true
end

-- What a property of this kind keeps of `given`. nil and what is wrong when it does not take it: the type it expects, or a
-- whole sentence with a point.
function property.convert(of: string, stored: string, given: any): (any, string?)
	local found = kind.typeof(given)
	if of == "Bool" then
		if found == "number" then
			if given == 0 then
				missing.raise("Setting a boolean property to 0", "Roblox takes numbers, but what 0 is there is not known", 0)
			end
			return true, nil
		end
		return given, if found == "boolean" then nil else "boolean"
	elseif of == "String" or of == "ContentId" then
		if found == "number" then
			return tostring(given), nil
		end
		return given, if found == "string" then nil else "string"
	elseif of == "Float32" or of == "Float64" or of == "Int32" or of == "Int64" then
		local number = if found == "string" then tonumber(given) elseif found == "number" then given else nil
		if number == nil then
			return nil, "number"
		elseif of == "Float32" then
			return value.float(number), nil
		end
		return if of == "Float64" then number else math.round(number), nil
	elseif of == "Ref" then
		return given, if given == nil or found == "Instance" then nil else "Instance"
	elseif string.sub(of, 1, 5) == "Enum." then
		local list = enum.find(string.sub(of, 6))
		if not list then
			return given, if found == "EnumItem" then nil else of
		elseif found == "string" then
			local item = list:FromName(given)
			return item, if item then nil else `Invalid value "{given}" for enum {string.sub(of, 6)}.`
		elseif found == "number" then
			return list:FromValue(given), if list:FromValue(given) then nil else of
		end
		return given, if found == "EnumItem" and given.EnumType == list then nil else of
	elseif of == "Color3" and stored == ">Color3uint8" then
		if found ~= "Color3" then
			return nil, "Color3"
		end
		local function byte(part: number): number
			return math.clamp(math.round(part * 255), 0, 255)
		end
		return Color3.fromRGB(byte(given.R), byte(given.G), byte(given.B)), nil
	elseif SAME[of] then
		return given, if found == of then nil elseif of == "CFrame" then "CoordinateFrame" else of
	end
	return nil, `a {of}, which bloodmoon test does not have`
end

local function vector3(v: { number }): any
	return Vector3.new(v[1], v[2], v[3])
end

local MAKE: { [string]: (any) -> any } = {
	Bool = function(v)
		return v
	end,
	Vector2 = function(v)
		return Vector2.new(v[1], v[2])
	end,
	Vector3 = vector3,
	Color3 = function(v)
		return Color3.new(v[1], v[2], v[3])
	end,
	Color3uint8 = function(v)
		return Color3.fromRGB(v[1], v[2], v[3])
	end,
	UDim = function(v)
		return UDim.new(v[1], v[2])
	end,
	UDim2 = function(v)
		return UDim2.new(v[1][1], v[1][2], v[2][1], v[2][2])
	end,
	Rect = function(v)
		return ranges.Rect.new(v[1][1], v[1][2], v[2][1], v[2][2])
	end,
	NumberRange = function(v)
		return ranges.NumberRange.new(v[1], v[2])
	end,
	CFrame = function(v)
		local x, y, z = v.orientation[1], v.orientation[2], v.orientation[3]
		local at = v.position
		return cframe.new(at[1], at[2], at[3], x[1], x[2], x[3], y[1], y[2], y[3], z[1], z[2], z[3])
	end,
	Font = function(v)
		return font.new(v.family, v.weight, v.style)
	end,
	NumberSequence = function(v)
		local points = {}
		for at, one in v.keypoints do
			points[at] = ranges.NumberSequenceKeypoint.new(one.time, one.value, one.envelope)
		end
		return ranges.NumberSequence.new(points)
	end,
	ColorSequence = function(v)
		local points = {}
		for at, one in v.keypoints do
			points[at] =
				ranges.ColorSequenceKeypoint.new(one.time, Color3.new(one.color[1], one.color[2], one.color[3]))
		end
		return ranges.ColorSequence.new(points)
	end,
}
for _, name in { "String", "ContentId", "Float32", "Float64", "Int32", "Int64" } do
	MAKE[name] = MAKE.Bool
end

-- The default of a property from the database; nil when it is of a kind we lack.
function property.default(of: string, given: any): any
	local name, held = next(given)
	if name == "Enum" then
		local list = enum.find(string.sub(of, 6))
		return if list then list:FromValue(held) else nil
	end
	local make = MAKE[name]
	return if make then make(held) else nil
end

return property
