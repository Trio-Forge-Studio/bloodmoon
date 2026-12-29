-- Compiled with roblox-ts v3.0.0-dev-d850993
local names = { "Item<string>", "Space.Inner", "string", "unknown", "names", "Name", "text", #"Item<string>" }
local Named
do
	Named = setmetatable({}, {
		__tostring = function()
			return "Named"
		end,
	})
	Named.__index = Named
	function Named.new(...)
		local self = setmetatable({}, Named)
		return self:constructor(...) or self
	end
	function Named:constructor()
	end
	function Named:which()
		return "Named"
	end
end
local file = { "src/shared/names.ts", 21, #"src/shared/names.ts" }
local _binding = {
	version = "1.2.3",
	name = "shop",
}
local version = _binding.version
local name = _binding.name
local about = "sells \"things\"\n\tand more"
local isPrivate = true
local level = 12.5
local author_1 = {
	name = "Ada",
	nested = {
		["deep-key"] = 7,
		on = false,
	},
}
-- The author.
local author = author_1
local author_2 = {
	name = "Ada",
	nested = {
		["deep-key"] = 7,
		on = false,
	},
}
local author_3 = {
	name = "Ada",
	nested = {
		["deep-key"] = 7,
		on = false,
	},
}
local function twice()
	local again = author_2
	return { again, author_3, nil }
end
local all = {
	Branch = "feature/shop",
	Commit = "0123456",
	CommitHash = "0123456789abcdef0123456789abcdef01234567",
	LatestTag = "v2",
	ISODate = "2024-02-03T04:05:06.789Z",
	Timestamp = 1706933107,
}
local some = {
	Branch = "feature/shop",
	Commit = "0123456",
}
local branch = ({
	Branch = "feature/shop",
}).Branch
local tag = ({
	LatestTag = "v2",
}).LatestTag
local hash = ({
	CommitHash = "0123456789abcdef0123456789abcdef01234567",
}).CommitHash
local date = { ({
	ISODate = "2024-02-03T04:05:06.789Z",
}).ISODate, ({
	Timestamp = 1706933107,
}).Timestamp }
local time = 1706933106
local millis = 1706933106789
local iso = "2024-02-03T04:05:06.789Z"
local when = DateTime.fromIsoDate("2024-02-03T04:05:06.789Z")
local sum = 1706933106 + ({
	Timestamp = 1706933107,
}).Timestamp
return {
	twice = twice,
	names = names,
	Named = Named,
	file = file,
	version = version,
	name = name,
	about = about,
	isPrivate = isPrivate,
	level = level,
	author = author,
	all = all,
	some = some,
	branch = branch,
	tag = tag,
	hash = hash,
	date = date,
	time = time,
	millis = millis,
	iso = iso,
	when = when,
	sum = sum,
}
