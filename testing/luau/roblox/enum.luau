-- `Enum`: made from the class database, one at a time when it is asked for.

local kind = require("./kind")
local missing = require("./missing")
local value = require("./value")
local classes = require("./classes")
local names = require("./names")

local enum = {}

local made: { [string]: any } = {}

-- For each enum, its items by their old names.
local renamed: { [string]: { [string]: string } } = {}
for _, text in names.renamed do
	local fields = string.split(text, "\t")
	renamed[fields[1]] = renamed[fields[1]] or {}
	renamed[fields[1]][fields[2]] = fields[3]
end

local enum_methods = {}
local item_methods = {}

local item_meta = value.define("EnumItem", {
	get = {
		Name = function(raw)
			return raw.name
		end,
		Value = function(raw)
			return raw.value
		end,
		EnumType = function(raw)
			return raw.enum
		end,
	},
	methods = item_methods,
	tostring = function(raw)
		return `Enum.{value.raw(raw.enum).name}.{raw.name}`
	end,
	unknown = function(raw, key: string): string
		return `{key} is not a valid member of "Enum.{value.raw(raw.enum).name}.{raw.name}"`
	end,
	closed = true,
})

function item_methods.IsA(self: any, name: any): boolean
	return value.raw(value.expect(self, item_meta, "EnumItem", 1, "IsA").enum).name == name
end

local enum_meta: any = kind.define("Enum", {})

enum_meta.__index = function(self: any, key: any): any
	local raw = value.raw(self)
	if enum_methods[key] then
		return enum_methods[key]
	elseif raw.by_name[key] then
		return raw.by_name[key]
	end
	error(`{tostring(key)} is not a valid member of "Enum.{raw.name}"`, 0)
end
enum_meta.__newindex = function(_, key: any)
	error(`{tostring(key)} cannot be assigned to`, 0)
end
enum_meta.__tostring = function(self: any): string
	return value.raw(self).name
end

function enum_methods.GetEnumItems(self: any): { any }
	return table.clone(value.expect(self, enum_meta, "Enum", 1, "GetEnumItems").items)
end

function enum_methods.FromName(self: any, name: any): any
	local raw = value.expect(self, enum_meta, "Enum", 1, "FromName")
	kind.check(name, "string", 1, "FromName")
	return raw.by_name[name]
end

function enum_methods.FromValue(self: any, number: any): any
	local raw = value.expect(self, enum_meta, "Enum", 1, "FromValue")
	kind.check(number, "number", 1, "FromValue")
	for _, item in raw.items do
		if item.Value == number then
			return item
		end
	end
	return nil
end

local function find(name: string): any
	if made[name] then
		return made[name]
	end
	local list = classes.enum(name)
	if not list then
		return nil
	end
	local raw = { name = name, items = {}, by_name = {} }
	local object = value.new(enum_meta, raw)
	for _, one in list do
		local item = value.new(item_meta, { name = one.name, value = one.value, enum = object })
		table.insert(raw.items, item)
		raw.by_name[one.name] = item
	end
	for old, new in renamed[name] or {} do
		raw.by_name[old] = raw.by_name[old] or raw.by_name[new]
	end
	made[name] = object
	return object
end

local all_meta: any = kind.define("Enums", {})

all_meta.__index = function(_: any, key: any): any
	if key == "GetEnums" then
		return function()
			missing.raise("Enum:GetEnums", "it does not know all enums", 2)
		end
	end
	local found = if type(key) == "string" then find(key) else nil
	if not found then
		error(
			`{tostring(key)} is not a valid member of "Enum"\nIf Roblox has it: bloodmoon test does not know it yet. Mock it, or run this spec in Roblox.`,
			0
		)
	end
	return found
end
all_meta.__newindex = function(_, key: any)
	error(`{tostring(key)} cannot be assigned to`, 0)
end
all_meta.__tostring = function(): string
	return "Enums"
end

enum.library = setmetatable({}, all_meta) :: any

enum.find = find

-- An argument that names an item: the item, its name or its number, as Roblox takes them.
function enum.item(given: any, name: string, position: number, called: string, default: string?): any
	local object = find(name)
	if given == nil and default then
		return object[default]
	elseif value.is(given, item_meta) and value.raw(given).enum == object then
		return given
	end
	local found = if type(given) == "string"
		then object:FromName(given)
		elseif type(given) == "number" then object:FromValue(given)
		else nil
	if not found then
		error(`invalid argument #{position} to '{called}' ({name} expected, got {kind.typeof(given)})`, 3)
	end
	return found
end

return enum
