-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What asks for the keys of a list or a tuple stands before the list does.
local k = "size"
local zero = "0"
local n = 0
local push = "push"
local all = nil
local mapped = function(m)
	return m.size
end
local function take(key)
	return `{key}`
end
local function pick(list, key)
	return list[key + 1]
end
local taken = { take("size"), take("1"), take(1) }
local some = {
	[0] = true,
}
local held = {
	key = "1",
	at = {
		a = "0",
	},
}
local rest = "1"
local function which(key)
	if key == "0" then
		return "first"
	end
	if type(key) == "number" then
		return `at {key}`
	end
	return "other"
end
local Reader
do
	Reader = setmetatable({}, {
		__tostring = function()
			return "Reader"
		end,
	})
	Reader.__index = Reader
	function Reader.new(...)
		local self = setmetatable({}, Reader)
		return self:constructor(...) or self
	end
	function Reader:constructor(key)
		self.key = key
	end
	function Reader:read(list)
		return list[self.key + 1]
	end
end
local reader = Reader.new("1"):read({ 5, 4 })
-- 0 is a key, and Luau takes it for true.
local function holds(key)
	return if key ~= 0 and key == key and key then "holds" else "zero"
end
local both = { holds(0), holds("0") }
return {
	take = take,
	pick = pick,
	which = which,
	holds = holds,
	k = k,
	zero = zero,
	n = n,
	push = push,
	all = all,
	mapped = mapped,
	taken = taken,
	some = some,
	held = held,
	rest = rest,
	Reader = Reader,
	reader = reader,
	both = both,
}
