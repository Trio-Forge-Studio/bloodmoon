-- CFrame. The place and the three rows of the rotation are held in Luau's vectors, 32 bits each. Roblox's own steps are
-- not public. Those here are rounded in the one order of many tried that gives its digits, in all that Studio was asked.

local enum = require("./enum")
local kind = require("./kind")
local missing = require("./missing")
local value = require("./value")
local vectors = require("./vector")

local raw_of, expect, number, float = value.raw, value.expect, value.number, value.float
local vector3, V3 = vectors.vector3, vectors.V3
local create = vector.create
-- Roblox's sum is never -0. That of Luau is or is not, after how it was compiled.
local function dot(a: vector, b: vector): number
	return vector.dot(a, b) + 0
end

type Raw = { at: vector, x: vector, y: vector, z: vector }

local C: any

-- `x`, `y`, `z` are rows: x is R00, R01, R02.
local function cframe(at: vector, x: vector, y: vector, z: vector): any
	return value.new(C, { at = at, x = x, y = y, z = z })
end

local function columns(raw: Raw): (vector, vector, vector)
	local x, y, z = raw.x, raw.y, raw.z
	return create(x.x, y.x, z.x), create(x.y, y.y, z.y), create(x.z, y.z, z.z)
end

local function from_columns(at: vector, a: vector, b: vector, c: vector): any
	return cframe(at, create(a.x, b.x, c.x), create(a.y, b.y, c.y), create(a.z, b.z, c.z))
end

local function turn(raw: Raw, v: vector): vector
	return create(dot(raw.x, v), dot(raw.y, v), dot(raw.z, v))
end

local function multiply(a: Raw, b: Raw): any
	local one, two, three = columns(b)
	local function row(of: vector): vector
		return create(dot(of, one), dot(of, two), dot(of, three))
	end
	return cframe(turn(a, b.at) + a.at, row(a.x), row(a.y), row(a.z))
end

local function inverse(raw: Raw): any
	local x, y, z = columns(raw)
	local turned: Raw = { at = vector.zero, x = x, y = y, z = z }
	return cframe(turn(turned, -raw.at), x, y, z)
end

local X, Y, Z = create(1, 0, 0), create(0, 1, 0), create(0, 0, 1)

-- Rotations ---------------------------------------------------------------------------------------------------------

local function circle(angle: number): (number, number)
	local rounded = float(angle)
	return math.cos(rounded), math.sin(rounded)
end

local function around_x(angle: number): Raw
	local c, s = circle(angle)
	return { at = vector.zero, x = X, y = create(0, c, -s), z = create(0, s, c) }
end
local function around_y(angle: number): Raw
	local c, s = circle(angle)
	return { at = vector.zero, x = create(c, 0, s), y = Y, z = create(-s, 0, c) }
end
local function around_z(angle: number): Raw
	local c, s = circle(angle)
	return { at = vector.zero, x = create(c, -s, 0), y = create(s, c, 0), z = Z }
end

-- "XYZ" turns around Z first: the matrices stand in the order of the name.
local function euler(x: number, y: number, z: number, order: string): any
	local turns: { [string]: Raw } = { X = around_x(x), Y = around_y(y), Z = around_z(z) }
	local first, second, third = string.match(order, "(.)(.)(.)")
	return multiply(raw_of(multiply(turns[first :: string], turns[second :: string])), turns[third :: string])
end

local function to_xyz(raw: Raw): (number, number, number)
	local sine = raw.x.z
	if sine >= 1 or sine <= -1 then
		-- Straight up or down two of the angles turn the same way: Z is taken as 0.
		local both = math.atan2(raw.y.x, raw.y.y)
		return float(if sine > 0 then both else -both), float(if sine > 0 then math.pi / 2 else -math.pi / 2), 0
	end
	return float(math.atan2(-raw.y.z, raw.z.z)), float(math.asin(sine)), float(math.atan2(-raw.x.y, raw.x.x))
end

local function to_yxz(raw: Raw): (number, number, number)
	local sine = -raw.y.z
	if sine >= 1 or sine <= -1 then
		return float(if sine > 0 then math.pi / 2 else -math.pi / 2), float(math.atan2(-raw.z.x, raw.x.x)), 0
	end
	return float(math.asin(sine)), float(math.atan2(raw.x.z, raw.z.z)), float(math.atan2(raw.y.x, raw.y.y))
end

local function float_dot(a: vector, b: vector): number
	return float(float(float(a.x * b.x) + float(a.y * b.y)) + float(a.z * b.z))
end

local function from_axis_angle(axis: vector, angle: number, at: vector): any
	local size = float(math.sqrt(float_dot(axis, axis)))
	local unit = if axis == vector.zero then X else create(axis.x / size, axis.y / size, axis.z / size)
	local cosine, sine = circle(angle)
	local c, s = float(cosine), float(sine)
	local t = float(1 - c)
	local x, y, z = unit.x, unit.y, unit.z
	local function part(a: number, b: number): number
		return float(float(a * b) * t)
	end
	return cframe(
		at,
		create(part(x, x) + c, part(x, y) - float(z * s), part(x, z) + float(y * s)),
		create(part(x, y) + float(z * s), part(y, y) + c, part(y, z) - float(x * s)),
		create(part(x, z) - float(y * s), part(y, z) + float(x * s), part(z, z) + c)
	)
end

type Quaternion = { number }

local function dot4(p: Quaternion, q: Quaternion): number
	return float(
		float(float(float(p[1] * q[1]) + float(p[2] * q[2])) + float(p[3] * q[3])) + float(p[4] * q[4])
	)
end

local function unit4(q: Quaternion): Quaternion
	local size = dot4(q, q)
	if size == 0 then
		return { 0, 0, 0, 1 }
	end
	local by = float(1 / float(math.sqrt(size)))
	return { float(q[1] * by), float(q[2] * by), float(q[3] * by), float(q[4] * by) }
end

local function from_quaternion(at: vector, q: Quaternion): any
	local unit = unit4(q)
	local x, y, z, w = unit[1], unit[2], unit[3], unit[4]
	-- Twice the sum of two products.
	local function twice(a: number, b: number, c: number, d: number): number
		return 2 * float(float(a * b) + float(c * d))
	end
	return cframe(
		at,
		create(1 - twice(y, y, z, z), twice(x, y, -w, z), twice(x, z, w, y)),
		create(twice(x, y, w, z), 1 - twice(x, x, z, z), twice(y, z, -w, x)),
		create(twice(x, z, -w, y), twice(y, z, w, x), 1 - twice(x, x, y, y))
	)
end

-- Starts from the largest part, so that nothing is divided by almost zero.
local function to_quaternion(raw: Raw): Quaternion
	local a, b, c = raw.x, raw.y, raw.z
	-- `size` is four times the square of the largest part, the others are divided by four times that part.
	local function made(size: number): (number, number)
		local root = float(math.sqrt(size))
		return float(0.5 * root), float(0.5 / root)
	end
	if a.x + b.y + c.z > 0 then
		local w, by = made(float(float(float(a.x + b.y) + c.z) + 1))
		return { float(float(c.y - b.z) * by), float(float(a.z - c.x) * by), float(float(b.x - a.y) * by), w }
	elseif a.x >= b.y and a.x >= c.z then
		local x, by = made(float(float(float(a.x - b.y) - c.z) + 1))
		return { x, float(float(b.x + a.y) * by), float(float(c.x + a.z) * by), float(float(c.y - b.z) * by) }
	elseif b.y >= c.z then
		local y, by = made(float(float(float(b.y - c.z) - a.x) + 1))
		return { float(float(a.y + b.x) * by), y, float(float(c.y + b.z) * by), float(float(a.z - c.x) * by) }
	end
	local z, by = made(float(float(float(c.z - a.x) - b.y) + 1))
	return { float(float(a.z + c.x) * by), float(float(b.z + c.y) * by), z, float(float(b.x - a.y) * by) }
end

-- Between two rotations by their quaternions.
local function between(at: vector, a: Raw, b: Raw, part: number): any
	local from, to = unit4(to_quaternion(a)), unit4(to_quaternion(b))
	local cosine = dot4(from, to)
	local sign = if cosine < 0 then -1 else 1
	cosine *= sign
	local old, new = float(1 - part), part
	if cosine < 1 then
		local angle = float(math.acos(cosine))
		local by = float(1 / float(math.sqrt(float(1 - float(cosine * cosine)))))
		old = float(float(math.sin(float(old * angle))) * by)
		new = float(float(math.sin(float(part * angle))) * by)
	end
	local q = {}
	for i = 1, 4 do
		q[i] = float(float(old * from[i]) + float(new * to[i] * sign))
	end
	return from_quaternion(at, q)
end

local function to_axis_angle(raw: Raw): (vector, number)
	local q = to_quaternion(raw)
	local x, y, z = q[1], q[2], q[3]
	local length = math.sqrt(x * x + y * y + z * z)
	if length < 1e-7 then
		return X, 0
	end
	local a, b, c = raw.x, raw.y, raw.z
	local out = create(c.y - b.z, a.z - c.x, b.x - a.y)
	local angle = math.atan2(float(math.sqrt(float_dot(out, out))), float(float(float(a.x + b.y) + c.z) - 1))
	-- The short way round.
	local way = if q[4] < 0 then -length else length
	return create(x / way, y / way, z / way), angle
end

local function look(at: vector, direction: vector, up: vector): any
	local size = vector.magnitude(direction)
	if not (size > 0) then
		-- Roblox divides by zero.
		local nothing = create(0 / 0, 0 / 0, 0 / 0)
		return cframe(at, nothing, nothing, nothing)
	end
	local forward = vector.normalize(direction)
	local right = vector.cross(forward, up)
	if not (vector.magnitude(right) > 1e-6) then
		-- Up or down: then it takes X as up, and along X it takes Y.
		right = vector.cross(forward, if math.abs(forward.x) > 0.99 then Y else X)
	end
	right = vector.normalize(right)
	return from_columns(at, right, vector.cross(right, forward), -forward)
end

-- Members -------------------------------------------------------------------------------------------------------------

local methods = {}

local function self_of(self: any, method: string): Raw
	return expect(self, C, "CFrame", 1, method)
end

-- `ToWorldSpace` and its like take any number of arguments and give as many results.
local function each(meta: any, name: string, method: string, work: (Raw, any) -> any)
	return function(self: any, ...: any): ...any
		local raw = self_of(self, method)
		local results = table.pack(...)
		for at = 1, results.n do
			results[at] = work(raw, expect(results[at], meta, name, at, method))
		end
		return table.unpack(results, 1, results.n)
	end
end

function methods.Inverse(self: any): any
	return inverse(self_of(self, "Inverse"))
end

function methods.Lerp(self: any, goal: any, alpha: any): any
	local a, b = self_of(self, "Lerp"), expect(goal, C, "CFrame", 1, "Lerp")
	local part = number(alpha, 2, "Lerp")
	if part == 0 then
		return self
	elseif part == 1 then
		return goal
	end
	return between(a.at + (b.at - a.at) * part, a, b, float(part))
end

function methods.Orthonormalize(self: any): any
	local raw = self_of(self, "Orthonormalize")
	local function unit(v: vector): vector
		return v * float(1 / float(math.sqrt(float_dot(v, v))))
	end
	local x, y, z = columns(raw)
	x = unit(x)
	y = unit(y - x * float_dot(x, y))
	z -= x * float_dot(x, z)
	return from_columns(raw.at, x, y, unit(z - y * float_dot(y, z)))
end

function methods.GetComponents(self: any): ...number
	local raw = self_of(self, "GetComponents")
	local p, x, y, z = raw.at, raw.x, raw.y, raw.z
	return p.x, p.y, p.z, x.x, x.y, x.z, y.x, y.y, y.z, z.x, z.y, z.z
end

function methods.ToEulerAnglesXYZ(self: any): (number, number, number)
	return to_xyz(self_of(self, "ToEulerAnglesXYZ"))
end

function methods.ToEulerAnglesYXZ(self: any): (number, number, number)
	return to_yxz(self_of(self, "ToEulerAnglesYXZ"))
end

function methods.ToOrientation(self: any): (number, number, number)
	return to_yxz(self_of(self, "ToOrientation"))
end

function methods.ToEulerAngles(self: any, order: any): (number, number, number)
	local raw = self_of(self, "ToEulerAngles")
	local name = enum.item(order, "RotationOrder", 1, "ToEulerAngles", "XYZ").Name
	if name == "XYZ" then
		return to_xyz(raw)
	elseif name == "YXZ" then
		return to_yxz(raw)
	end
	missing.raise(`CFrame:ToEulerAngles(Enum.RotationOrder.{name})`, nil, 2)
end

function methods.ToAxisAngle(self: any): (any, number)
	local axis, angle = to_axis_angle(self_of(self, "ToAxisAngle"))
	return vector3(axis), float(angle)
end

function methods.AngleBetween(self: any, other: any): number
	local a, b = self_of(self, "AngleBetween"), expect(other, C, "CFrame", 1, "AngleBetween")
	local _, angle = to_axis_angle(raw_of(multiply(raw_of(inverse(a)), b)))
	return float(angle)
end

function methods.FuzzyEq(self: any, other: any, epsilon: any): boolean
	local a, b = self_of(self, "FuzzyEq"), expect(other, C, "CFrame", 1, "FuzzyEq")
	local room = number(epsilon, 2, "FuzzyEq", 1e-5)
	for _, name in { "at", "x", "y", "z" } do
		local one, two = (a :: any)[name], (b :: any)[name]
		if not (vectors.near(one.x, two.x, room) and vectors.near(one.y, two.y, room) and vectors.near(one.z, two.z, room)) then
			return false
		end
	end
	return true
end

local function column(at: number, sign: number): (Raw) -> any
	return function(raw: Raw): any
		return vector3((select(at, columns(raw))) * sign)
	end
end
local function place(raw: Raw): any
	return vector3(raw.at)
end
local right, up, back, front = column(1, 1), column(2, 1), column(3, 1), column(3, -1)

local get: { [string]: (Raw) -> any } = {
	Position = place,
	p = place,
	Rotation = function(raw: Raw): any
		return cframe(vector.zero, raw.x, raw.y, raw.z)
	end,
	XVector = right,
	YVector = up,
	ZVector = back,
	RightVector = right,
	UpVector = up,
	LookVector = front,
	rightVector = right,
	upVector = up,
	lookVector = front,
}
for name, read in
	{
		X = function(raw: Raw): number
			return raw.at.x
		end,
		Y = function(raw: Raw): number
			return raw.at.y
		end,
		Z = function(raw: Raw): number
			return raw.at.z
		end,
	}
do
	get[name] = read
	get[string.lower(name)] = read
end

C = value.define("CFrame", {
	get = get,
	methods = methods,
	tostring = function(raw: Raw): string
		local texts = {}
		for _, part in { raw.at, raw.x, raw.y, raw.z } do
			table.insert(texts, value.text(part.x))
			table.insert(texts, value.text(part.y))
			table.insert(texts, value.text(part.z))
		end
		return table.concat(texts, ", ")
	end,
})

methods.ToWorldSpace = each(C, "CFrame", "ToWorldSpace", multiply)
methods.ToObjectSpace = each(C, "CFrame", "ToObjectSpace", function(raw, other)
	return multiply(raw_of(inverse(raw)), other)
end)
methods.PointToWorldSpace = each(V3, "Vector3", "PointToWorldSpace", function(raw, point)
	return vector3(turn(raw, point) + raw.at)
end)
methods.PointToObjectSpace = each(V3, "Vector3", "PointToObjectSpace", function(raw, point)
	local x, y, z = columns(raw)
	local away = point - raw.at
	return vector3(create(dot(x, away), dot(y, away), dot(z, away)))
end)
methods.VectorToWorldSpace = each(V3, "Vector3", "VectorToWorldSpace", function(raw, direction)
	return vector3(turn(raw, direction))
end)
methods.VectorToObjectSpace = each(V3, "Vector3", "VectorToObjectSpace", function(raw, direction)
	local x, y, z = columns(raw)
	return vector3(create(dot(x, direction), dot(y, direction), dot(z, direction)))
end)

methods.components = methods.GetComponents
for _, name in
	{
		"Inverse",
		"Lerp",
		"PointToObjectSpace",
		"PointToWorldSpace",
		"ToAxisAngle",
		"ToEulerAngles",
		"ToEulerAnglesXYZ",
		"ToEulerAnglesYXZ",
		"ToObjectSpace",
		"ToOrientation",
		"ToWorldSpace",
		"VectorToObjectSpace",
		"VectorToWorldSpace",
	}
do
	-- The old names begin with a small letter.
	methods[string.lower(string.sub(name, 1, 1)) .. string.sub(name, 2)] = methods[name]
end

C.__eq = function(a: any, b: any): boolean
	local one, two = raw_of(a), raw_of(b)
	return one.at == two.at and one.x == two.x and one.y == two.y and one.z == two.z
end
C.__mul = function(a: any, b: any): any
	local raw = expect(a, C, "CFrame", 1)
	if value.is(b, V3) then
		return vector3(turn(raw, raw_of(b)) + raw.at)
	elseif value.is(b, C) then
		return multiply(raw, raw_of(b))
	end
	error(`invalid argument #2 (Vector3 expected, got {kind.typeof(b)})`, 2)
end
C.__add = function(a: any, b: any): any
	local raw = expect(a, C, "CFrame", 1)
	return cframe(raw.at + expect(b, V3, "Vector3", 2), raw.x, raw.y, raw.z)
end
C.__sub = function(a: any, b: any): any
	local raw = expect(a, C, "CFrame", 1)
	return cframe(raw.at - expect(b, V3, "Vector3", 2), raw.x, raw.y, raw.z)
end

-- The global ------------------------------------------------------------------------------------------------------------

local function make(...: any): any
	local count = select("#", ...)
	local first, second = ...
	if count == 0 then
		return cframe(vector.zero, X, Y, Z)
	elseif value.is(first, V3) then
		if count == 1 then
			return cframe(raw_of(first), X, Y, Z)
		end
		local at, target = raw_of(first), expect(second, V3, "Vector3", 2, "new")
		return look(at, target - at, Y)
	elseif count ~= 3 and count ~= 7 and count ~= 12 then
		if count == 1 then
			expect(first, V3, "Vector3", 1, "new")
		end
		error(`Invalid number of arguments: {count}`, 2)
	end
	local n = {}
	for at = 1, count do
		n[at] = number((select(at, ...)), at, "new")
	end
	local at = create(n[1], n[2], n[3])
	if count == 3 then
		return cframe(at, X, Y, Z)
	elseif count == 7 then
		return from_quaternion(at, { float(n[4]), float(n[5]), float(n[6]), float(n[7]) })
	end
	return cframe(at, create(n[4], n[5], n[6]), create(n[7], n[8], n[9]), create(n[10], n[11], n[12]))
end

local function from_euler(called: string, order: string): (any, any, any) -> any
	return function(x: any, y: any, z: any): any
		return euler(number(x, 1, called), number(y, 2, called), number(z, 3, called), order)
	end
end

return value.library("CFrame", {
	new = make,
	identity = make(),
	Angles = from_euler("Angles", "XYZ"),
	fromEulerAnglesXYZ = from_euler("fromEulerAnglesXYZ", "XYZ"),
	fromEulerAnglesYXZ = from_euler("fromEulerAnglesYXZ", "YXZ"),
	fromOrientation = from_euler("fromOrientation", "YXZ"),
	fromEulerAngles = function(x: any, y: any, z: any, order: any): any
		local name = enum.item(order, "RotationOrder", 4, "fromEulerAngles", "XYZ").Name
		return euler(number(x, 1, "fromEulerAngles"), number(y, 2, "fromEulerAngles"), number(z, 3, "fromEulerAngles"), name)
	end,
	fromAxisAngle = function(axis: any, angle: any): any
		return from_axis_angle(expect(axis, V3, "Vector3", 1, "fromAxisAngle"), number(angle, 2, "fromAxisAngle"), vector.zero)
	end,
	fromMatrix = function(at: any, x: any, y: any, z: any): any
		local place_, a, b =
			expect(at, V3, "Vector3", 1, "fromMatrix"),
			expect(x, V3, "Vector3", 2, "fromMatrix"),
			expect(y, V3, "Vector3", 3, "fromMatrix")
		local c = if z == nil
			then vector.normalize(vector.cross(a, b))
			else expect(z, V3, "Vector3", 4, "fromMatrix")
		return from_columns(place_, a, b, c)
	end,
	lookAt = function(at: any, target: any, above: any): any
		local from = expect(at, V3, "Vector3", 1, "lookAt")
		local direction = expect(target, V3, "Vector3", 2, "lookAt") - from
		return look(from, direction, if above == nil then Y else expect(above, V3, "Vector3", 3, "lookAt"))
	end,
	lookAlong = function(at: any, direction: any, above: any): any
		return look(
			expect(at, V3, "Vector3", 1, "lookAlong"),
			expect(direction, V3, "Vector3", 2, "lookAlong"),
			if above == nil then Y else expect(above, V3, "Vector3", 3, "lookAlong")
		)
	end,
}, "fromRotationBetweenVectors")
