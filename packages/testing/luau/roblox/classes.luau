-- Reads the class database, a class at a time when it is first asked for: most runs meet few of them. What it has read
-- never changes, and all worlds share it.
--
-- `database.classes` has a text for each class: a line with its name, its superclass and its tags; a line for each
-- property (name, kind, what a script may do, how it is stored); an empty line; and its defaults as JSON, those of its
-- superclasses included, where `*` stands for the usual ones. Tabs are between the parts of a line. `database.enums` has
-- a text for each enum: its name, then a line for each item with its number.

local database = require("./database")
local json = require("./json")

export type Property = {
	-- "Bool", "Float32", "Vector3", ... as rbx-dom calls them, or "Enum.Material".
	kind: string,
	-- "rw", "r", "w", "c" for one that has methods of its own, "-" for one that scripts do not see.
	access: string,
	stored: string,
}

export type Class = {
	name: string,
	superclass: string?,
	creatable: boolean,
	service: boolean,
	properties: { [string]: Property },
	-- Still as JSON.
	defaults: { [string]: string },
}

local texts: { [string]: string } = {}
for _, text in database.classes do
	texts[string.match(text, "^%w+") :: string] = text
end

local lists: { [string]: string } = {}
for _, text in database.enums do
	lists[string.match(text, "^%w+") :: string] = text
end

local read: { [string]: Class } = {}

local function add_defaults(line: string, to: { [string]: string })
	local name, value = string.match(line, "^([^\t]+)\t(.*)$")
	if name then
		to[name :: string] = value :: string
	end
end

local function read_class(text: string): Class
	local lines = string.split(text, "\n")
	local head = string.split(lines[1], "\t")
	local class: Class = {
		name = head[1],
		superclass = if head[2] == "-" then nil else head[2],
		creatable = not table.find(head, "NotCreatable", 3),
		service = table.find(head, "Service", 3) ~= nil,
		properties = {},
		defaults = {},
	}
	local at = 2
	while lines[at] and lines[at] ~= "" do
		local words = string.split(lines[at], "\t")
		class.properties[words[1]] = { kind = words[2], access = words[3], stored = words[4] }
		at += 1
	end
	for rest = at + 1, #lines do
		if lines[rest] == "*" then
			for _, line in string.split(database.usual, "\n") do
				add_defaults(line, class.defaults)
			end
		else
			add_defaults(lines[rest], class.defaults)
		end
	end
	return class
end

local classes = {}

function classes.class(name: string): Class?
	local known = read[name]
	if not known and texts[name] then
		known = read_class(texts[name])
		read[name] = known
	end
	return known
end

-- The items of an enum in Roblox's order.
function classes.enum(name: string): { { name: string, value: number } }?
	local text = lists[name]
	if not text then
		return nil
	end
	local items = {}
	for item, number in string.gmatch(text, "\n([^\t\n]+)\t(%d+)") do
		table.insert(items, { name = item, value = tonumber(number) :: number })
	end
	return items
end

local chains: { [string]: { any } } = {}

-- A class and those above it. One we do not know, as of a newer Roblox, still is an Instance.
function classes.chain(name: string): { any }
	local chain = chains[name]
	if not chain then
		chain = {}
		local at: string? = name
		while at do
			local class: any = classes.class(at)
				or { name = at, superclass = "Instance", properties = {}, defaults = {}, unknown = true }
			table.insert(chain, class)
			at = class.superclass
		end
		chains[name] = chain
	end
	return chain
end

local function search(class: string, name: string): any
	for _, above in classes.chain(class) do
		local found = above.properties[name]
		if found then
			if found.access == "-" then
				return nil
			elseif string.sub(found.stored, 1, 1) == "@" then
				local real = search(class, string.sub(found.stored, 2))
				if real then
					return real
				end
			end
			return { name = name, kind = found.kind, access = found.access, stored = found.stored, class = above.name }
		end
	end
	return nil
end

local properties: { [string]: { [string]: any } } = {}

-- What a script can see as a property of a class, and its name: an old name may stand for another.
function classes.property(class: string, name: string): any
	local known = properties[class]
	if not known then
		known = {}
		properties[class] = known
	end
	local found = known[name]
	if found == nil then
		found = search(class, name) or false
		known[name] = found
	end
	return found or nil
end

function classes.default(class: Class, name: string): any
	local text = class.defaults[name]
	return if text then json.decode(text) else nil
end

return classes
