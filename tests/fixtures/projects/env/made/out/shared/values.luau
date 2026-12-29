-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What the macros become, by where they stand.
local token = "from the session"
local withDefault = "a 'default'\t"
local template = `the {8080} {token}`
local nothing = nil
local bare = `plain`
local url = "https://a.b/?c=d # not a comment"
local list = { "line one\nline two", "a \"b\" \\n", "some words", "\"quoted\"", "\"", "", nil, "yes", "\u{00E9} \"\u{2192}\" \u{1f600} \\", "2", "1", "2", "3", "", "2" }
local numbers = {
	port = 8080,
	level = 3.5,
	none = nil,
	hex = 16,
	big = 1000000,
	words = 1500,
	negative = nil,
}
local port = 8080
local level = 3.5
local flags = { true, false, false, true, false, true, false, not true }
local TOKEN_1 = "from the session"
-- Named first, before the statement.
local _condition = TOKEN_1
if _condition == nil then
	_condition = "nobody"
end
local joined = _condition
local TOKEN_2 = "from the session"
local TOKEN_3 = "from the session"
local PORT_1 = 8080
local _condition_1 = PORT_1
if _condition_1 == nil then
	_condition_1 = 0
end
print(TOKEN_2 == "a", TOKEN_3 .. "c", _condition_1 + 1)
local MISSING_1 = "assigned"
withDefault = MISSING_1
local PORT_2 = 8080
local function later(given)
	if given == nil then
		given = "from the session"
	end
	-- A comment.
	local own = PORT_2 * 2
	local _result
	if given ~= nil then
		_result = own
	else
		local _result_1 = "some words"
		if _result_1 ~= nil then
			_result_1 = #_result_1
		end
		_result = _result_1
	end
	return _result
end
local PORT_3 = 8080
local Config
do
	Config = setmetatable({}, {
		__tostring = function()
			return "Config"
		end,
	})
	Config.__index = Config
	function Config.new(...)
		local self = setmetatable({}, Config)
		return self:constructor(...) or self
	end
	function Config:constructor(level)
		if level == nil then
			level = 3.5
		end
		self.level = level
		local _condition_2 = PORT_3
		if _condition_2 == nil then
			_condition_2 = 1
		end
		self.port = _condition_2
		self.name = "production"
		self.is = true
	end
	Config.token = "from the session"
end
print(token, template, nothing, bare, port, level)
return {
	later = later,
	url = url,
	list = list,
	numbers = numbers,
	flags = flags,
	joined = joined,
	Config = Config,
}
