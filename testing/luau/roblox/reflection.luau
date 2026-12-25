-- ReflectionService: the names of the classes, which React turns into its tags.

local creation = require("./creation")
local database = require("./database")
local missing = require("./missing")
local texts = require("./names")

-- All that the stand-ins know by name, also those that `Instance.new` does not make here: that is an error with a reason, and
-- one that says more than a class which is not in the list. In the order of the alphabet, as Roblox tells of none.
local sorted: { string }? = nil

local function names(): { string }
	if sorted then
		return sorted
	end
	local known = table.clone(creation.names) :: { [string]: any }
	for _, list in { database.classes, texts.classes } do
		for _, text in list do
			known[string.match(text, "^%w+") :: string] = true
		end
	end
	local list = {}
	for name in known do
		table.insert(list, name)
	end
	table.sort(list)
	sorted = list
	return list
end

-- What the documentation calls a `ReflectedClass`.
local reflected = {
	__index = function(_, key: any): never
		missing.raise(`ReflectedClass.{tostring(key)}`, "only Name is there", 2)
	end,
	__iter = function(): never
		missing.raise("Going through a ReflectedClass", "only its Name is there", 2)
	end,
}

-- parts: instances
return function(parts: any)
	parts.instances.define("ReflectionService", {
		methods = {
			GetClasses = function(_: any, filter: any): { any }
				if filter ~= nil then
					missing.raise("A filter for ReflectionService:GetClasses", nil, 2)
				end
				local list = {}
				for at, name in names() do
					list[at] = setmetatable({ Name = name }, reflected)
				end
				return list
			end,
		},
	})
end
