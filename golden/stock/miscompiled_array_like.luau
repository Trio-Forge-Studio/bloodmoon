-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The first element of an `ArrayLike` is at 0, as that of any list. roblox-ts reads it at the place that is written, where
-- Luau has nothing.
local list = { 1, 2, 3 }
local like = list
local at = 1
print(like[0], like[at])
print(like[#like - 1])
print(list[1], list[at + 1], list[#list], #like)
-- What is made of one.
local named = list
local kept = list
local either = like
local less = list
local some = list
local both = list
print(named[at], kept[at], either[at], less[at + 1], some[at], both[at])
local function mapped(of, other)
	local _exp = of[0]
	local _result = other
	if _result ~= nil then
		_result = _result[0]
	end
	return { _exp, _result }
end
print(mapped(list, { "a" }))
local function first(of)
	return of[0]
end
local function last(of)
	return of[#of - 1]
end
local function maybe(of)
	local _result = of
	if _result ~= nil then
		_result = _result[at]
	end
	return _result
end
print(first({ "a", "b" }), last(list), (maybe({ "a", "b" })), (maybe()))
local one = like[0]
local _key = at
local two = like[_key]
print(one, two)
local nested = { { "a" }, { "b", "c" } }
print(nested[1][0], nested[at][at])
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < #like) then
			break
		end
		print(like[i])
	end
end
-- An object with numbers for keys is no list.
local object = {
	[0] = "zero",
	[1] = "one",
}
print(object[0], object[at])
return nil
