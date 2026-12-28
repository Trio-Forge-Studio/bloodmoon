-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `Map`, `Set` and the keys of an object keep no order in Luau, and that of putting in in JavaScript.
-- There are so many members that no table gives them back in that order by chance.
local names = string.split("quick brown fox jumps over the lazy dog while seven wizards mix a potion of green jam", " ")
local set = {}
local map = {}
local record = {}
local _arg0 = function(name, i)
	set[name] = true
	map[name] = i
	record[name] = i
end
for _k, _v in names do
	_arg0(_v, _k - 1, names)
end
local fromSet = {}
for name in set do
	table.insert(fromSet, name)
end
local fromMap = {}
for name in map do
	table.insert(fromMap, name)
end
local fromEach = {}
local _arg0_1 = function(_, name)
	table.insert(fromEach, name)
	return #fromEach
end
for _k, _v in map do
	_arg0_1(_v, _k, map)
end
local fromRecord = {}
for name in pairs(record) do
	table.insert(fromRecord, name)
end
local wanted = table.concat(names, " ")
print(`a set in order: {table.concat(fromSet, " ") == wanted}`)
print(`a map in order: {table.concat(fromMap, " ") == wanted}`)
print(`forEach in order: {table.concat(fromEach, " ") == wanted}`)
print(`an object in order: {table.concat(fromRecord, " ") == wanted}`)
-- The same members come, whatever the order.
for _, list in { fromSet, fromMap, fromEach, fromRecord } do
	table.sort(list)
	print(table.concat(list, " "))
end
-- A list keeps its order in both.
print(table.concat(names, " "))
return nil
