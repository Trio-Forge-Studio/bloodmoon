-- Vector2, Vector3 and the `vector` library. The numbers are held in Luau's own vectors, which have 32 bits and are
-- what Roblox's Vector3 is, so sums and lengths come out the same.

local enum = require("./enum")
local kind = require("./kind")
local value = require("./value")

local new, raw_of, is, expect, number = value.new, value.raw, value.is, value.expect, value.number

-- Vector3 ---------------------------------------------------------------------------------------------------------

local V3: any
local three = {}

-- One object per value, as equal vectors are the same key of a table in Roblox. Luau finds a vector by its value.
local known: { [vector]: any } = setmetatable({}, { __mode = "v" }) :: any

local function vector3(raw: vector): any
	-- NaN equals nothing, and cannot be a key.
	if raw ~= raw then
		return new(V3, raw)
	end
	local found = known[raw]
	if not found then
		-- 0 and -0 are one key, so they must be one value: whichever came first would show otherwise.
		found = new(V3, raw + vector.zero)
		known[raw] = found
	end
	return found
end

-- The other side of `*` and `/`: a number stands for all three.
local function operand(given: any, sign: string, left: any, right: any): any
	if is(given, V3) then
		return raw_of(given)
	elseif type(given) == "number" then
		return vector.create(given, given, given)
	end
	error(`attempt to perform arithmetic ({sign}) on {kind.typeof(left)} and {kind.typeof(right)}`, 3)
end

local function other3(self: any, other: any, method: string): (vector, vector)
	return expect(self, V3, "Vector3", 1, method), expect(other, V3, "Vector3", 1, method)
end

function three.Dot(self: any, other: any): number
	local a, b = other3(self, other, "Dot")
	return vector.dot(a, b)
end

function three.Cross(self: any, other: any): any
	local a, b = other3(self, other, "Cross")
	return vector3(vector.cross(a, b))
end

function three.Lerp(self: any, goal: any, alpha: any): any
	local a, b = other3(self, goal, "Lerp")
	local part = number(alpha, 2, "Lerp")
	return vector3(if part == 1 then b else a + (b - a) * part)
end

function three.Angle(self: any, other: any, axis: any): number
	local a, b = other3(self, other, "Angle")
	return if axis == nil
		then vector.angle(a, b)
		else vector.angle(a, b, expect(axis, V3, "Vector3", 2, "Angle"))
end

-- The room for error grows with the number, as the documentation says of it.
local function near(a: number, b: number, epsilon: number): boolean
	return a == b or math.abs(a - b) <= epsilon * (math.abs(a) + 1)
end

function three.FuzzyEq(self: any, other: any, epsilon: any): boolean
	local a, b = other3(self, other, "FuzzyEq")
	local room = number(epsilon, 2, "FuzzyEq", 1e-5)
	return near(a.x, b.x, room) and near(a.y, b.y, room) and near(a.z, b.z, room)
end

function three.Abs(self: any): any
	return vector3(vector.abs(expect(self, V3, "Vector3", 1, "Abs")))
end

function three.Ceil(self: any): any
	return vector3(vector.ceil(expect(self, V3, "Vector3", 1, "Ceil")))
end

function three.Floor(self: any): any
	return vector3(vector.floor(expect(self, V3, "Vector3", 1, "Floor")))
end

function three.Sign(self: any): any
	return vector3(vector.sign(expect(self, V3, "Vector3", 1, "Sign")))
end

local function fold(meta: any, name: string, method: string, pick: (vector, vector) -> vector, self: any, ...: any)
	local result = expect(self, meta, name, 1, method)
	for at = 1, select("#", ...) do
		result = pick(result, expect((select(at, ...)), meta, name, at, method))
	end
	return result
end

function three.Max(self: any, ...: any): any
	return vector3(fold(V3, "Vector3", "Max", vector.max, self, ...))
end

function three.Min(self: any, ...: any): any
	return vector3(fold(V3, "Vector3", "Min", vector.min, self, ...))
end

three.lerp = three.Lerp
three.isClose = three.FuzzyEq

local function x(raw: vector): number
	return raw.x
end
local function y(raw: vector): number
	return raw.y
end
local function z(raw: vector): number
	return raw.z
end

local function unit3(raw: vector): any
	return vector3(vector.normalize(raw))
end

V3 = value.define("Vector3", {
	lua_type = "vector",
	get = {
		X = x,
		Y = y,
		Z = z,
		x = x,
		y = y,
		z = z,
		Magnitude = vector.magnitude,
		magnitude = vector.magnitude,
		Unit = unit3,
		unit = unit3,
	},
	methods = three,
	tostring = tostring,
})
V3.__eq = function(a: any, b: any): boolean
	return raw_of(a) == raw_of(b)
end
V3.__unm = function(a: any): any
	return vector3(-raw_of(a))
end
V3.__add = function(a: any, b: any): any
	if not (is(a, V3) and is(b, V3)) then
		error(`attempt to perform arithmetic (add) on {kind.typeof(a)} and {kind.typeof(b)}`, 2)
	end
	return vector3(raw_of(a) + raw_of(b))
end
V3.__sub = function(a: any, b: any): any
	if not (is(a, V3) and is(b, V3)) then
		error(`attempt to perform arithmetic (sub) on {kind.typeof(a)} and {kind.typeof(b)}`, 2)
	end
	return vector3(raw_of(a) - raw_of(b))
end
V3.__div = function(a: any, b: any): any
	return vector3(operand(a, "div", a, b) / operand(b, "div", a, b))
end
V3.__idiv = function(a: any, b: any): any
	return vector3(operand(a, "idiv", a, b) // operand(b, "idiv", a, b))
end
V3.__mul = function(a: any, b: any): any
	return vector3(operand(a, "mul", a, b) * operand(b, "mul", a, b))
end

local NORMALS: { [string]: vector } = {
	Right = vector.create(1, 0, 0),
	Top = vector.create(0, 1, 0),
	Back = vector.create(0, 0, 1),
	Left = vector.create(-1, 0, 0),
	Bottom = vector.create(0, -1, 0),
	Front = vector.create(0, 0, -1),
}

local function from_normal(id: any): any
	return vector3(NORMALS[enum.item(id, "NormalId", 1, "FromNormalId").Name])
end

local function from_axis(id: any): any
	local name = enum.item(id, "Axis", 1, "FromAxis").Name
	return vector3(vector.create(if name == "X" then 1 else 0, if name == "Y" then 1 else 0, if name == "Z" then 1 else 0))
end

local zero3, one3 = vector3(vector.zero), vector3(vector.one)

local Vector3 = value.library("Vector3", {
	new = function(a: any, b: any, c: any): any
		return vector3(vector.create(number(a, 1, "new"), number(b, 2, "new"), number(c, 3, "new")))
	end,
	FromNormalId = from_normal,
	fromNormalId = from_normal,
	FromAxis = from_axis,
	fromAxis = from_axis,
	zero = zero3,
	one = one3,
	xAxis = vector3(vector.create(1, 0, 0)),
	yAxis = vector3(vector.create(0, 1, 0)),
	zAxis = vector3(vector.create(0, 0, 1)),
	max = three.Max,
	min = three.Min,
})

-- Vector2 ---------------------------------------------------------------------------------------------------------

local V2: any
local two = {}

local function vector2(raw: vector): any
	return new(V2, raw)
end

local function operand2(given: any, position: number): any
	if type(given) == "number" then
		return vector.create(given, given, 1)
	elseif type(given) == "string" and tonumber(given) then
		local number = tonumber(given) :: number
		return vector.create(number, number, 1)
	end
	return expect(given, V2, "Vector2", position, nil, 4)
end

local function other2(self: any, other: any, method: string): (vector, vector)
	return expect(self, V2, "Vector2", 1, method), expect(other, V2, "Vector2", 1, method)
end

function two.Dot(self: any, other: any): number
	local a, b = other2(self, other, "Dot")
	return vector.dot(a, b)
end

function two.Cross(self: any, other: any): number
	local a, b = other2(self, other, "Cross")
	return vector.cross(a, b).z
end

function two.Lerp(self: any, goal: any, alpha: any): any
	local a, b = other2(self, goal, "Lerp")
	local part = number(alpha, 2, "Lerp")
	return vector2(if part == 1 then b else a + (b - a) * part)
end

function two.Angle(self: any, other: any, signed: any): number
	local a, b = other2(self, other, "Angle")
	local angle = value.float(math.atan2(vector.cross(a, b).z, vector.dot(a, b)))
	return if signed then angle else math.abs(angle)
end

function two.FuzzyEq(self: any, other: any, epsilon: any): boolean
	local a, b = other2(self, other, "FuzzyEq")
	local room = number(epsilon, 2, "FuzzyEq", 1e-5)
	return math.abs(a.x - b.x) <= room and math.abs(a.y - b.y) <= room
end

function two.Abs(self: any): any
	return vector2(vector.abs(expect(self, V2, "Vector2", 1, "Abs")))
end

function two.Ceil(self: any): any
	return vector2(vector.ceil(expect(self, V2, "Vector2", 1, "Ceil")))
end

function two.Floor(self: any): any
	return vector2(vector.floor(expect(self, V2, "Vector2", 1, "Floor")))
end

function two.Sign(self: any): any
	return vector2(vector.sign(expect(self, V2, "Vector2", 1, "Sign")))
end

function two.Max(self: any, ...: any): any
	return vector2(fold(V2, "Vector2", "Max", vector.max, self, ...))
end

function two.Min(self: any, ...: any): any
	return vector2(fold(V2, "Vector2", "Min", vector.min, self, ...))
end

two.lerp = two.Lerp

local function unit2(raw: vector): any
	local unit = vector.normalize(raw)
	-- The third number of a Vector2 stays 0, also where the others are NaN.
	return vector2(vector.create(unit.x, unit.y, 0))
end

V2 = value.define("Vector2", {
	get = {
		X = x,
		Y = y,
		x = x,
		y = y,
		Magnitude = vector.magnitude,
		magnitude = vector.magnitude,
		Unit = unit2,
		unit = unit2,
	},
	methods = two,
	tostring = function(raw: vector): string
		return `{value.text(raw.x)}, {value.text(raw.y)}`
	end,
})
V2.__eq = function(a: any, b: any): boolean
	return raw_of(a) == raw_of(b)
end
V2.__unm = function(a: any): any
	local raw = raw_of(a)
	return vector2(vector.create(-raw.x, -raw.y, 0))
end
V2.__add = function(a: any, b: any): any
	return vector2(expect(a, V2, "Vector2", 1) + expect(b, V2, "Vector2", 2))
end
V2.__sub = function(a: any, b: any): any
	return vector2(expect(a, V2, "Vector2", 1) - expect(b, V2, "Vector2", 2))
end
V2.__mul = function(a: any, b: any): any
	return vector2(operand2(a, 1) * operand2(b, 2))
end

-- 0 / 0 is NaN, which must not come into the third number.
local function divide(a: any, b: any, whole: boolean): any
	local left, right = operand2(a, 1), operand2(b, 2)
	left, right = vector.create(left.x, left.y, 0), vector.create(right.x, right.y, 1)
	return vector2(if whole then left // right else left / right)
end
V2.__div = function(a: any, b: any): any
	return divide(a, b, false)
end
V2.__idiv = function(a: any, b: any): any
	return divide(a, b, true)
end

local Vector2 = value.library("Vector2", {
	new = function(a: any, b: any): any
		return vector2(vector.create(number(a, 1, "new"), number(b, 2, "new"), 0))
	end,
	zero = vector2(vector.zero),
	one = vector2(vector.create(1, 1, 0)),
	xAxis = vector2(vector.create(1, 0, 0)),
	yAxis = vector2(vector.create(0, 1, 0)),
	max = two.Max,
	min = two.Min,
})

-- `vector` -----------------------------------------------------------------------------------------------------------

-- In Roblox its values are Vector3s, so ours takes and gives the stand-in.
local function lift(name: string, gives_vector: boolean): any
	local work = (vector :: any)[name]
	return function(...: any): any
		local args = table.pack(...)
		for at = 1, args.n do
			if is(args[at], V3) then
				args[at] = raw_of(args[at])
			elseif type(args[at]) == "table" then
				error(`invalid argument #{at} to '{name}' (vector expected, got {kind.typeof(args[at])})`, 2)
			end
		end
		local result = work(table.unpack(args, 1, args.n))
		return if gives_vector then vector3(result) else result
	end
end

local lifted: any = { zero = zero3, one = one3 }
for _, name in { "create", "normalize", "cross", "floor", "ceil", "abs", "sign", "clamp", "max", "min" } do
	lifted[name] = lift(name, true)
end
for _, name in { "magnitude", "dot", "angle" } do
	lifted[name] = lift(name, false)
end
lifted.lerp = function(a: any, b: any, alpha: any): any
	return three.Lerp(a, b, alpha)
end

return {
	Vector2 = Vector2,
	Vector3 = Vector3,
	vector = table.freeze(lifted),
	-- For the other types.
	V2 = V2,
	V3 = V3,
	vector2 = vector2,
	vector3 = vector3,
	near = near,
}
