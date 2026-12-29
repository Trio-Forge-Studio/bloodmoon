-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `0 in list` says whether the list has a first element: its places count from 1 in Luau and from 0 in JavaScript.
local list = { 7, 9 }
local none = {}
print(list[0] ~= nil, list[1] ~= nil, list[2] ~= nil, none[0] ~= nil)
local at = 1
print(list[at] ~= nil, list[at + 1] ~= nil, list[at - 2] ~= nil)
print(list["0"] ~= nil, list["2"] ~= nil, list["01"] ~= nil, list.tag ~= nil)
-- Behind a type that is a list only by what it holds, and by its bound.
local fixed = list
local pushless = list
print(fixed[0] ~= nil, fixed[2] ~= nil, pushless[0] ~= nil, pushless[2] ~= nil)
local function has(of, key)
	return of[key] ~= nil
end
print(has(list, 0), has(list, 2), has(none, 0))
local function maybe(of, key)
	return of ~= nil and of[key] ~= nil
end
print(maybe(list, 0), maybe(list, 2), maybe(nil, 0))
local pair = { 1 }
print(pair[0] ~= nil, pair[1] ~= nil)
-- A key that can be a place or a name.
local named = { 3, 4 }
named.tag = 5
local function own(key)
	return named[key] ~= nil
end
print(own(0), own(2), own("tag"), own("0"))
local function named_by(key)
	return named[key] ~= nil
end
print(named_by("1"), named_by("2"), named_by("tag"), named_by("other"))
local turns = 0
local function turn()
	turns += 1
	return if turns % 2 == 0 then "tag" else 1
end
print(named[turn()] ~= nil, named[turn()] ~= nil, turns)
-- What is no list keeps its keys.
local lined = {
	[1] = "one",
}
print(lined[0] ~= nil, lined[1] ~= nil, lined.name ~= nil)
local kinds = {
	a = 1,
}
print(kinds.a ~= nil, kinds.b ~= nil)
if list[0] ~= nil then
	print("first", list[1])
end
print(not (list[2] ~= nil), if list[0] ~= nil then "some" else "none")
return nil
