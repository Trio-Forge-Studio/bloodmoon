-- Font: a family, a weight and a style. No letters are measured here.

local enum = require("./enum")
local fonts = require("./fonts")
local kind = require("./kind")
local value = require("./value")

local F: any

local function font(family: any, weight: any, style: any, called: string): any
	return value.new(F, {
		family = family,
		weight = enum.item(weight, "FontWeight", 2, called, "Regular"),
		style = enum.item(style, "FontStyle", 3, called, "Normal"),
	})
end

F = value.define("Font", {
	get = {
		Family = function(raw)
			return raw.family
		end,
		Weight = function(raw)
			return raw.weight
		end,
		Style = function(raw)
			return raw.style
		end,
		Bold = function(raw)
			return raw.weight.Value >= 600
		end,
	},
	tostring = function(raw)
		return `Font \{ Family = {raw.family}, Weight = {raw.weight.Name}, Style = {raw.style.Name} }`
	end,
})
F.__eq = function(a: any, b: any): boolean
	local one, two = value.raw(a), value.raw(b)
	return one.family == two.family and one.weight == two.weight and one.style == two.style
end

return value.library("Font", {
	new = function(family: any, weight: any, style: any): any
		kind.check(family, "string", 1, "new")
		return font(family, weight, style, "new")
	end,
	fromName = function(name: any, weight: any, style: any): any
		kind.check(name, "string", 1, "fromName")
		return font(`rbxasset://fonts/families/{name}.json`, weight, style, "fromName")
	end,
	fromId = function(id: any, weight: any, style: any): any
		return font(`rbxassetid://{value.number(id, 1, "fromId")}`, weight, style, "fromId")
	end,
	fromEnum = function(given: any): any
		local item = enum.item(given, "Font", 1, "fromEnum")
		local family, weight, is_italic = fonts.face(item.Name)
		if not family then
			error(`Font.fromEnum: {item} is no font`, 0)
		end
		local list = enum.library.FontWeight
		return font(family, list:FromValue(weight), if is_italic then "Italic" else "Normal", "fromEnum")
	end,
})
