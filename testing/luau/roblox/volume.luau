-- Region3, Ray, Faces and Axes.

local cframe = require("./cframe")
local kind = require("./kind")
local value = require("./value")
local vectors = require("./vector")

local new, raw_of, expect, number = value.new, value.raw, value.expect, value.number
local V3, Vector3 = vectors.V3, vectors.Vector3

local function field(name: string): (any) -> any
	return function(raw: any): any
		return raw[name]
	end
end

-- A Vector3 that may be left out.
local function place(given: any, position: number): any
	if given == nil then
		return Vector3.zero
	end
	expect(given, V3, "Vector3", position, "new", 4)
	return given
end

-- Region3 -----------------------------------------------------------------------------------------------------------

local R: any
local region_methods = {}

local function region(min: any, max: any): any
	return new(R, { min = min, max = max })
end

function region_methods.ExpandToGrid(self: any, resolution: any): any
	local raw = expect(self, R, "Region3", 1, "ExpandToGrid")
	local size = number(resolution, 1, "ExpandToGrid")
	if not (size > 0) then
		error("Resolution has to be a positive number", 0)
	end
	return region((raw.min / size):Floor() * size, (raw.max / size):Ceil() * size)
end

R = value.define("Region3", {
	get = {
		CFrame = function(raw: any): any
			return cframe.new((raw.min + raw.max) / 2)
		end,
		Size = function(raw: any): any
			return raw.max - raw.min
		end,
	},
	methods = region_methods,
	tostring = function(raw: any): string
		return `{cframe.new((raw.min + raw.max) / 2)}; {raw.max - raw.min}`
	end,
})
R.__eq = function(a: any, b: any): boolean
	return raw_of(a).min == raw_of(b).min and raw_of(a).max == raw_of(b).max
end

-- Ray ---------------------------------------------------------------------------------------------------------------

local L: any
local ray_methods = {}

local function ray(origin: any, direction: any): any
	return new(L, { origin = origin, direction = direction })
end

-- Right only for a ray with a direction of length 1, as in Roblox.
function ray_methods.ClosestPoint(self: any, point: any): any
	local raw = expect(self, L, "Ray", 1, "ClosestPoint")
	expect(point, V3, "Vector3", 1, "ClosestPoint")
	local along = (point - raw.origin):Dot(raw.direction)
	return if along > 0 then raw.origin + raw.direction * along else raw.origin
end

function ray_methods.Distance(self: any, point: any): number
	expect(self, L, "Ray", 1, "Distance")
	expect(point, V3, "Vector3", 1, "Distance")
	return (point - ray_methods.ClosestPoint(self, point)).Magnitude
end

local function unit(raw: any): any
	return ray(raw.origin, raw.direction.Unit)
end

L = value.define("Ray", {
	get = { Origin = field("origin"), Direction = field("direction"), Unit = unit, unit = unit },
	methods = ray_methods,
	tostring = function(raw: any): string
		return `\{{raw.origin}}, \{{raw.direction}}`
	end,
})
L.__eq = function(a: any, b: any): boolean
	return raw_of(a).origin == raw_of(b).origin and raw_of(a).direction == raw_of(b).direction
end

-- Faces and Axes ----------------------------------------------------------------------------------------------------

local FACES = { "Right", "Top", "Back", "Left", "Bottom", "Front" }
local AXES = { "X", "Y", "Z" }
local AXIS_OF = { Right = "X", Left = "X", Top = "Y", Bottom = "Y", Back = "Z", Front = "Z" }

-- A set of `names`. `name_of(name)` is which of them another name reads.
local function set(called: string, names: { string }, others: { [string]: string }): any
	local get: any = {}
	for _, name in names do
		get[name] = function(raw: any): boolean
			return raw[name] == true
		end
	end
	for name, own in others do
		get[name] = get[own]
	end
	local meta: any = value.define(called, {
		get = get,
		tostring = function(raw: any): string
			local held = {}
			for _, name in names do
				if raw[name] then
					table.insert(held, name)
				end
			end
			return table.concat(held, ", ")
		end,
	})
	meta.__eq = function(a: any, b: any): boolean
		return tostring(a) == tostring(b)
	end
	return meta
end

local F, A = set("Faces", FACES, {}), set("Axes", AXES, AXIS_OF)

-- What is no face or axis is passed over, without a word.
local function chosen(meta: any, ...: any): any
	local raw = {}
	for at = 1, select("#", ...) do
		local item = select(at, ...)
		if kind.typeof(item) == "EnumItem" then
			local of = tostring(item.EnumType)
			if of == "NormalId" then
				raw[if meta == A then AXIS_OF[item.Name] else item.Name] = true
			elseif of == "Axis" and meta == A then
				raw[item.Name] = true
			end
		end
	end
	return new(meta, raw)
end

return {
	Region3 = value.library("Region3", {
		new = function(min: any, max: any): any
			return region(place(min, 1), place(max, 2))
		end,
	}),
	Ray = value.library("Ray", {
		new = function(origin: any, direction: any): any
			return ray(place(origin, 1), place(direction, 2))
		end,
	}),
	Faces = value.library("Faces", {
		new = function(...: any): any
			return chosen(F, ...)
		end,
	}),
	Axes = value.library("Axes", {
		new = function(...: any): any
			return chosen(A, ...)
		end,
	}),
}
