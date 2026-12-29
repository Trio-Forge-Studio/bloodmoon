-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A list with named fields beside its places. Only a place counts from 1 in Luau, a name stays as it is.
local list = { 1, 2, 3 }
local tagged = list
tagged.tag = 7
print(tagged.tag, tagged[1], tagged["0" + 1])
local key = "tag"
tagged[key] = 8
tagged.tag += 1
print(tagged[key], tagged.tag)
local held = tagged.tag
local tag = tagged.tag
local first = tagged[1]
local second = tagged["1" + 1]
print(held, tag, first, second)
local plain = { 4, 5 }
plain.tag = 6
local _exp = plain.tag
local _exp_1 = plain[2]
local _result = plain
if _result ~= nil then
	_result = _result.tag
end
print(_exp, _exp_1, _result)
local function named(of, k)
	return of[k]
end
print((named(tagged, "tag")))
-- A key that can be either is asked when the program runs.
local function either(of, k)
	return of[if type(k) == "number" then k + 1 else k]
end
print((either(tagged, 1)), (either(tagged, "tag")))
local turns = 0
local function turn()
	turns += 1
	return if turns % 2 == 0 then "tag" else 2
end
local _index = turn()
local _exp_2 = tagged[if type(_index) == "number" then _index + 1 else _index]
local _index_1 = turn()
print(_exp_2, tagged[if type(_index_1) == "number" then _index_1 + 1 else _index_1], turns)
local keys = {
	k = "1",
}
local _index_2 = keys.k
print(tagged[if type(_index_2) == "number" or _index_2 == "0" or string.match(tostring(_index_2), "^[1-9]%d*$") ~= nil then _index_2 + 1 else _index_2])
keys.k = "tag"
print(tagged[keys.k])
local spelled = {
	k = "0",
}
local _index_3 = spelled.k
print(tagged[if type(_index_3) == "number" or _index_3 == "0" or string.match(tostring(_index_3), "^[1-9]%d*$") ~= nil then _index_3 + 1 else _index_3])
local function place(of, k)
	return of[k + 1]
end
print(place(tagged, "1"))
local _index_4 = turn()
tagged[if type(_index_4) == "number" then _index_4 + 1 else _index_4] = 30
local _index_5 = turn()
tagged[if type(_index_5) == "number" then _index_5 + 1 else _index_5] = 40
print(list[3], tagged.tag, turns)
local _key = turn()
local taken = tagged[if type(_key) == "number" then _key + 1 else _key]
print(taken)
-- A list only as a whole: neither of the two has all that one has.
local numbers = { 1, 2, 3 }
local whole = numbers
numbers[1] = 9
print(whole[1], #whole)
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
		print(whole[i + 1])
	end
end
whole[2] = 10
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
