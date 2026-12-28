-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A list with named fields beside its places. Only a place counts from 1 in Luau, a name stays as it is.
local list = { 1, 2, 3 }
local tagged = list
tagged.tag = 7
print(tagged["tag" + 1], tagged[1], tagged["0" + 1])
local key = "tag"
tagged[key + 1] = 8
tagged["tag" + 1] += 1
print(tagged[key + 1], tagged.tag)
local held = tagged["tag" + 1]
local tag = tagged.tag
local first = tagged[1]
local second = tagged["1" + 1]
print(held, tag, first, second)
local plain = { 4, 5 }
plain["tag" + 1] = 6
local _exp = plain["tag" + 1]
local _exp_1 = plain[2]
local _result = plain
if _result ~= nil then
	_result = _result["tag" + 1]
end
print(_exp, _exp_1, _result)
local function named(of, k)
	return of[k + 1]
end
print((named(tagged, "tag")))
-- A key that can be either is asked when the program runs.
local function either(of, k)
	return of[k + 1]
end
print((either(tagged, 1)), (either(tagged, "tag")))
local turns = 0
local function turn()
	turns += 1
	return if turns % 2 == 0 then "tag" else 2
end
print(tagged[turn() + 1], tagged[turn() + 1], turns)
local keys = {
	k = "1",
}
print(tagged[keys.k + 1])
keys.k = "tag"
print(tagged[keys.k + 1])
local spelled = {
	k = "0",
}
print(tagged[spelled.k + 1])
local function place(of, k)
	return of[k + 1]
end
print(place(tagged, "1"))
tagged[turn() + 1] = 30
tagged[turn() + 1] = 40
print(list[3], tagged.tag, turns)
local _key = turn()
local taken = tagged[_key + 1]
print(taken)
-- A list only as a whole: neither of the two has all that one has.
local numbers = { 1, 2, 3 }
local whole = numbers
numbers[1] = 9
print(whole[0], #whole)
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < #whole) then
			break
		end
		print(whole[i])
	end
end
whole[1] = 10
print(numbers[2])
-- Copied into an object, a list keeps its places.
local _object = table.clone(whole)
setmetatable(_object, nil)
local copied = _object
local _object_1 = table.clone(whole)
setmetatable(_object_1, nil)
_object_1.name = "more"
local more = _object_1
print(copied[1], more[2], more.name)
return nil
