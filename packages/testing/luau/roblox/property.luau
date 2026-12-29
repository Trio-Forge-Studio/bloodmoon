-- The values of properties: what Roblox takes for each kind, and its defaults, which the database has as JSON.

local brickcolor = require("./brickcolor")
local cframe = require("./cframe")
local colors = require("./color")
local enum = require("./enum")
local font = require("./font")
local grid = require("./grid")
local kind = require("./kind")
local physical = require("./physical")
local ranges = require("./range")
local udims = require("./udim")
local value = require("./value")
local vectors = require("./vector")
local volumes = require("./volume")

local property = {}

local Vector2, Vector3, Color3 = vectors.Vector2, vectors.Vector3, colors.Color3
local UDim, UDim2 = udims.UDim, udims.UDim2

-- The kinds whose name is what `typeof` gives.
local SAME = {}
for name in
	string.gmatch(
		"Axes BrickColor CFrame Color3 ColorSequence Faces Font NumberRange NumberSequence PhysicalProperties Ray Rect"
			.. " Region3 Region3int16 UDim UDim2 Vector2 Vector2int16 Vector3 Vector3int16",
		"%S+"
	)
do
	SAME[name] = true
end

-- Whether nil is a value of this kind: no instance, and the physical properties of the material.
function property.may_be_nil(of: string): boolean
	return of == "Ref" or of == "PhysicalProperties"
end

-- What a property of this kind keeps of `given`. nil and what is wrong when it does not take it: the type it expects, or a
-- whole sentence with a point. Last, what Roblox only prints.
function property.convert(of: string, stored: string, given: any): (any, string?, string?)
	local found = kind.typeof(given)
	if of == "Bool" then
		-- As in an `if`: 0 is true, and so is "false".
		return if given then true else false, nil
	elseif of == "String" or of == "ContentId" then
		if found == "number" then
			return tostring(given), nil
		end
		return given, if found == "string" then nil else "string"
	elseif of == "Float32" or of == "Float64" or of == "Int32" or of == "Int64" then
		local number = if found == "string" then tonumber(given) elseif found == "number" then given else nil
		if number == nil then
			return 0, nil, `value of type {found} cannot be converted to a number`
		elseif of == "Float32" then
			return value.float(number), nil
		elseif of == "Int32" then
			return value.int32(number), nil
		end
		return if of == "Float64" then number else math.round(number), nil
	elseif of == "Ref" then
		return given, if given == nil or found == "Instance" then nil else "Instance"
	elseif string.sub(of, 1, 5) == "Enum." then
		local name = string.sub(of, 6)
		local list = enum.find(name)
		if not list then
			return given, if found == "EnumItem" then nil else of
		elseif found == "string" then
			local item = list:FromName(given)
			return item, if item then nil else `Invalid value "{given}" for enum {name}.`
		elseif found == "number" then
			return list:FromValue(given), if list:FromValue(given) then nil else `Invalid value {given} for enum {name}.`
		elseif found ~= "EnumItem" then
			return nil, "EnumItem, number, or string"
		elseif given.EnumType ~= list then
			return nil, `EnumItem of type {name} expected, got an EnumItem of type {given.EnumType}.`
		end
		return given, nil
	elseif of == "Color3" and stored == ">Color3uint8" then
		if found ~= "Color3" then
			return nil, "Color3"
		end
		local function byte(part: number): number
			return math.clamp(math.round(part * 255), 0, 255)
		end
		return Color3.fromRGB(byte(given.R), byte(given.G), byte(given.B)), nil
	elseif given == nil and property.may_be_nil(of) then
		return nil, nil
	elseif SAME[of] then
		return given, if found == of then nil elseif of == "CFrame" then "CoordinateFrame" else of
	end
	return nil, `a {of}, which bloodmoon test does not have`
end

local function vector3(v: { number }): any
	return Vector3.new(v[1], v[2], v[3])
end

local function vector3int16(v: { number }): any
	return grid.Vector3int16.new(v[1], v[2], v[3])
end

-- A list of names, such as `{ "Top", "Left" }`, as the items of an enum.
local function items(list: string, names: { string }): ...any
	local found = {}
	for at, name in names do
		found[at] = enum.library[list][name]
	end
	return table.unpack(found)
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
	BrickColor = brickcolor.new,
	Vector2int16 = function(v)
		return grid.Vector2int16.new(v[1], v[2])
	end,
	Vector3int16 = vector3int16,
	Region3int16 = function(v)
		return grid.Region3int16.new(vector3int16(v[1]), vector3int16(v[2]))
	end,
	Region3 = function(v)
		return volumes.Region3.new(vector3(v[1]), vector3(v[2]))
	end,
	Ray = function(v)
		return volumes.Ray.new(vector3(v.origin), vector3(v.direction))
	end,
	Faces = function(v)
		return volumes.Faces.new(items("NormalId", v))
	end,
	Axes = function(v)
		return volumes.Axes.new(items("Axis", v))
	end,
	PhysicalProperties = function(v)
		-- "Default": those of the material, which reading gives as nil.
		return if type(v) == "table"
			then physical.new(
				v.density,
				v.friction,
				v.elasticity,
				v.frictionWeight,
				v.elasticityWeight,
				v.acousticAbsorption
			)
			else nil
	end,
}
for _, name in { "String", "ContentId", "Float64", "Int32", "Int64" } do
	MAKE[name] = MAKE.Bool
end
-- The database and the tree write the fewest digits that tell the number.
MAKE.Float32 = value.float

-- What a value in full is, as the database and the tree of a project write it: `{ Vector3 = { 0, 1, 2 } }`. nil and why,
-- when it is of a kind we lack.
function property.make(of: string, given: any): (any, string?)
	local name, held = next(given)
	local list = nil
	if name == "Enum" then
		name, list = string.sub(of, 6), enum.find(string.sub(of, 6))
	elseif name == "EnumItem" then
		name, list, held = held.type, enum.find(held.type), held.value
	end
	if list then
		local item = list:FromValue(held)
		return item, if item then nil else `the enum {name} has no item {held} here`
	end
	local make = MAKE[name]
	if make then
		return make(held), nil
	end
	return nil, `it is a {name}`
end

-- What a project or a model says of a property, as reading it gives.
function property.told(of: string, stored: string, given: any): (any, string?)
	local made, why = property.make(of, given)
	if why then
		return nil, why
	end
	local kept, wanted = property.convert(of, stored, made)
	if wanted or kept == nil and not property.may_be_nil(of) then
		return nil, `{next(given)} where Roblox has {wanted or of}`
	end
	return kept, nil
end

-- What became of an old property that holds the address of an asset: the name of the new one.
function property.renewed(stored: string): string?
	return string.match(stored, "^!ContentIdToContent:(%w+)$")
end

-- The address in the value of the new one, if it is one.
function property.address(content: any): string?
	local held = content and content.Content
	return if held == "None" then "" elseif type(held) == "table" then held.Uri else nil
end

return property
