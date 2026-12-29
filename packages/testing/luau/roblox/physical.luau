-- PhysicalProperties. The values of the materials are those of Roblox's documentation.

local enum = require("./enum")
local kind = require("./kind")
local missing = require("./missing")
local value = require("./value")

local new, raw_of, number, float = value.new, value.raw, value.number, value.float

type Raw = {
	density: number,
	friction: number,
	elasticity: number,
	friction_weight: number,
	elasticity_weight: number,
	absorption: number?,
}

-- For each material its density, friction, elasticity, and the weights of the last two.
local MATERIALS = "Asphalt 2.36 0.8 0.2 0.3 1|Basalt 2.691 0.7 0.15 0.3 1|Brick 1.922 0.8 0.15 0.3 1|Cardboard 0.7 0.5 0.05 1 2|"
	.. "Carpet 1.1 0.4 0.25 1 2|CeramicTiles 2.4 0.51 0.2 1 1|ClayRoofTiles 2 0.51 0.2 1 1|Cobblestone 2.691 0.5 0.17 1 1|"
	.. "Concrete 2.403 0.7 0.2 0.3 1|CorrodedMetal 7.85 0.7 0.2 1 1|CrackedLava 2.691 0.65 0.15 1 1|"
	.. "DiamondPlate 7.85 0.35 0.25 1 1|Fabric 0.7 0.35 0.05 1 1|Foil 2.7 0.4 0.25 1 1|ForceField 2.403 0.25 0.2 1 1|"
	.. "Glacier 0.919 0.05 0.15 2 1|Glass 2.403 0.25 0.2 1 1|Granite 2.691 0.4 0.2 1 1|Grass 0.9 0.4 0.1 1 1.5|"
	.. "Ground 0.9 0.45 0.1 1 1|Ice 0.919 0.02 0.15 3 1|LeafyGrass 0.9 0.4 0.1 2 2|Leather 0.86 0.35 0.25 1 1|"
	.. "Limestone 2.691 0.5 0.15 1 1|Marble 2.563 0.2 0.17 1 1|Metal 7.85 0.4 0.25 1 1|Mud 0.9 0.3 0.07 3 4|"
	.. "Neon 0.7 0.3 0.2 1 1|Pavement 2.691 0.5 0.17 0.3 1|Pebble 2.403 0.4 0.17 1 1.5|Plaster 0.75 0.6 0.2 0.3 1|"
	.. "Plastic 0.7 0.3 0.5 1 1|Rock 2.691 0.5 0.17 1 1|RoofShingles 2.36 0.8 0.2 0.3 1|Rubber 1.3 1.5 0.95 3 2|"
	.. "Salt 2.165 0.5 0.05 1 1|Sand 1.602 0.5 0.05 5 2.5|Sandstone 2.691 0.5 0.15 5 1|SmoothPlastic 0.7 0.2 0.5 1 1|"
	.. "Slate 2.691 0.4 0.2 1 1|Snow 0.9 0.3 0.03 3 4|Wood 0.35 0.48 0.2 1 1|WoodPlanks 0.35 0.48 0.2 1 1|"

local function shown(raw: Raw): string
	return table.concat({
		value.short(raw.density),
		value.short(raw.friction),
		value.short(raw.elasticity),
		value.short(raw.friction_weight),
		value.short(raw.elasticity_weight),
	}, ", ")
end

local P: any = value.define("PhysicalProperties", {
	get = {
		Density = function(raw: Raw)
			return raw.density
		end,
		Friction = function(raw: Raw)
			return raw.friction
		end,
		Elasticity = function(raw: Raw)
			return raw.elasticity
		end,
		FrictionWeight = function(raw: Raw)
			return raw.friction_weight
		end,
		ElasticityWeight = function(raw: Raw)
			return raw.elasticity_weight
		end,
		AcousticAbsorption = function(raw: Raw): number
			return raw.absorption
				or missing.raise(
					"The value of PhysicalProperties.AcousticAbsorption",
					"its default is not documented",
					3
				)
		end,
	},
	tostring = shown,
})
P.__eq = function(a: any, b: any): boolean
	return shown(raw_of(a)) == shown(raw_of(b)) and raw_of(a).absorption == raw_of(b).absorption
end

local function of_material(given: any): any
	local name = enum.item(given, "Material", 1, "new").Name
	local list = string.match(`|{MATERIALS}`, `|{name} ([^|]+)|`)
	if not list then
		missing.raise(`PhysicalProperties.new(Enum.Material.{name})`, "its values are not documented", 2)
	end
	local parts = string.split(list :: string, " ")
	local function part(at: number): number
		return float(tonumber(parts[at]) :: number)
	end
	return new(P, {
		density = part(1),
		friction = part(2),
		elasticity = part(3),
		friction_weight = part(4),
		elasticity_weight = part(5),
	})
end

local function physical(...: any): any
	local first = ...
	if kind.typeof(first) == "EnumItem" or select("#", ...) == 1 then
		return of_material(first)
	end
	local given = { ... }
	local function part(at: number, low: number, high: number, default: number?): number
		return float(math.clamp(number(given[at], at, "new", default), low, high))
	end
	return new(P, {
		density = part(1, 0.0001, 100),
		friction = part(2, 0, 2),
		elasticity = part(3, 0, 1),
		friction_weight = part(4, 0, 100, 1),
		elasticity_weight = part(5, 0, 100, 1),
		absorption = if given[6] == nil then nil else part(6, 0, 1),
	})
end

return value.library("PhysicalProperties", { new = physical })
