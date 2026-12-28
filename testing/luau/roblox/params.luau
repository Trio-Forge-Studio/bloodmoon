-- RaycastParams and OverlapParams. They hold what a program puts in: the queries themselves are Roblox's alone, and can be mocked.

local enum = require("./enum")
local kind = require("./kind")
local property = require("./property")
local value = require("./value")

type Field = {
	kind: string,
	default: any,
	-- What else it asks of a value, or makes of it.
	check: ((any) -> any)?,
}

-- A list goes in and comes out as a copy. So adding to the one that was read changes nothing, as in Roblox.
local function instances(name: string, given: any): { any }
	if type(given) ~= "table" or kind.typeof(given) ~= "table" then
		error(`Unable to assign property {name}. Array expected, got {kind.typeof(given)}`, 0)
	end
	local list = {}
	for at, one in ipairs(given) do
		if kind.typeof(one) ~= "Instance" then
			error(`Unable to assign property {name}. Instance expected at {at}, got {kind.typeof(one)}`, 0)
		end
		list[at] = one
	end
	return list
end

local function at_least(name: string, least: number): (number) -> number
	return function(given: number): number
		if not (given >= least and given < math.huge) then
			error(`{name} must be finite and greater than or equal to {least}`, 0)
		end
		return given
	end
end

local SHARED: { [string]: Field } = {
	ExcludeInstances = { kind = "List?" },
	IncludeInstances = { kind = "List?" },
	FilterDescendantsInstances = { kind = "List", default = {} },
	FilterType = { kind = "Enum.RaycastFilterType", default = enum.library.RaycastFilterType.Exclude },
	CollisionGroup = { kind = "String", default = "Default" },
	RespectCanCollide = { kind = "Bool", default = false },
	BruteForceAllSlow = { kind = "Bool", default = false },
}

local function params(called: string, own: { [string]: Field }): any
	local fields = table.clone(SHARED)
	for name, field in own do
		fields[name] = field
	end
	local get: any = {}
	for name, field in fields do
		get[name] = function(raw: any): any
			local held = raw[name]
			if held == nil then
				held = field.default
			end
			return if type(held) == "table" and kind.typeof(held) == "table" then table.clone(held) else held
		end
	end

	local meta: any
	local methods = {}
	function methods.AddToFilter(self: any, given: any)
		local raw = value.expect(self, meta, called, 1, "AddToFilter")
		local list = get.FilterDescendantsInstances(raw)
		local more = if kind.typeof(given) == "Instance"
			then { given }
			else instances("FilterDescendantsInstances", given)
		table.move(more, 1, #more, #list + 1, list)
		raw.FilterDescendantsInstances = list
	end

	meta = value.define(called, {
		get = get,
		methods = methods,
		tostring = function(raw: any): string
			local texts = {}
			for name in fields do
				local held = get[name](raw)
				if type(held) == "table" and kind.typeof(held) == "table" then
					local names = {}
					for at, one in held do
						names[at] = tostring(one)
					end
					held = `\{{table.concat(names, ", ")}}`
				end
				table.insert(texts, `{name}={if kind.typeof(held) == "EnumItem" then held.Name else tostring(held)}`)
			end
			table.sort(texts)
			return `{called}\{{table.concat(texts, ", ")}}`
		end,
	})
	-- Unlike the other types, these can be changed.
	meta.__newindex = function(self: any, key: any, given: any)
		local field = fields[key]
		if not field then
			error(`{tostring(key)} is not a valid member of {called}`, 0)
		end
		local kept: any = nil
		if field.kind == "List" or field.kind == "List?" then
			kept = if given == nil and field.kind == "List?" then nil else instances(key, given)
		else
			local wanted: string?, said: string?
			kept, wanted, said = property.convert(field.kind, "=", given)
			if said or wanted then
				error(`Unable to assign property {key}. {said or `{wanted} expected, got {kind.typeof(given)}`}`, 0)
			end
		end
		value.raw(self)[key] = if field.check then field.check(kept) else kept
	end
	return value.library(called, {
		new = function(): any
			return value.new(meta, {})
		end,
	})
end

return {
	RaycastParams = params("RaycastParams", {
		IgnoreWater = { kind = "Bool", default = false },
		Margin = { kind = "Float32", default = 0, check = at_least("Margin", 0) },
		SizeGradient = { kind = "Float32", default = 0, check = at_least("SizeGradient", -1) },
	}),
	OverlapParams = params("OverlapParams", {
		MaxParts = { kind = "Int32", default = 0 },
		Tolerance = {
			kind = "Float32",
			default = 0,
			check = function(given: number): number
				return value.float(math.clamp(given, 0, 0.05))
			end,
		},
	}),
}
