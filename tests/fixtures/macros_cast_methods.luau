-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The methods of lists, maps, sets and texts that Luau has none of, seen as another type where they are called.
local list = { 1, 2 }
local ages = {
	ada = 36,
}
local names = {
	ada = true,
}
table.insert(list, 3)
print("push:", #list, table.concat(list, " "))
print("push nothing:", #list)
table.insert(list, 4)
local _exp = #list
-- ▼ ReadonlyMap.size ▼
local _size = 0
for _ in ages do
	_size += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlySet.size ▼
local _size_1 = 0
for _ in names do
	_size_1 += 1
end
-- ▲ ReadonlySet.size ▲
print("size:", _exp, _size, _size_1, #"text")
print("any:", next(ages) ~= nil, next(names) == nil, if next(ages) ~= nil then "some" else "none")
print("get:", ages.ada + 1, ages.bob)
print("has:", names.ada ~= nil, names[1] ~= nil)
local _arg0 = function(v)
	return v * 2
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#list)
for _k, _v in list do
	_newValue[_k] = _arg0(_v, _k - 1, list)
end
-- ▲ ReadonlyArray.map ▲
local doubled = _newValue
print("map:", doubled)
ages.bob = 40
-- ▼ ReadonlyMap.size ▼
local _size_2 = 0
for _ in ages do
	_size_2 += 1
end
-- ▲ ReadonlyMap.size ▲
print("set:", _size_2)
print("split:", (string.split("a,b", ",")))
-- With a `this`, which would be called with a `:`.
table.insert(list, 5)
print("this:", table.concat(list, " "), Vector2.new(1, 2) * 3)
-- What stands before runs once.
local asked = 0
local held = function()
	local _original = asked
	asked += 1
	return list
end
print("once:", ((table.find(held(), 2) or 0) - 1), asked)
-- Luau has the methods of texts, which stay functions with a type of the program's.
local word = "abc"
local given = { "a", "b" }
local _exp_1 = word:sub(2)
local _self = word
local _result = _self.sub
if _result ~= nil then
	_result = _result(_self, 3)
end
print("a text:", _exp_1, _result, string.upper(word))
print("spread:", ("%s and %s"):format(unpack(given)))
print("taken:", typeof(word.sub))
local key = function()
	print("asked for lower")
	return "lower"
end
print("by a key:", ("Ab")[key()]("Ab"))
-- A `push` of one's own is a function like others.
local own = {
	push = function(v)
		return v + 1
	end,
}
print("own:", (own.push(1)))
return nil
