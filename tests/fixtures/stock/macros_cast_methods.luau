-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The methods of lists, maps, sets and texts that Luau has none of, seen as another type where they are called.
local list = { 1, 2 }
local ages = {
	ada = 36,
}
local names = {
	ada = true,
}
print("push:", list.push(3), table.concat(list, " "))
print("push nothing:", list.push())
list["push" + 1](4)
print("size:", (list.size()), ages.size(), names.size(), "text".size())
local _exp = ages.size() > 0
local _value = names.size()
local _exp_1 = not (_value ~= 0 and _value == _value and _value)
local _value_1 = ages.size()
print("any:", _exp, _exp_1, if _value_1 ~= 0 and _value_1 == _value_1 and _value_1 then "some" else "none")
print("get:", ages.get("ada") + 1, ages.get("bob", 1))
print("has:", names.has("ada"), names.has(1))
local doubled = list.map(function(v)
	return v * 2
end)
print("map:", doubled)
-- ▼ ReadonlyMap.size ▼
local _size = 0
for _ in (ages.set("bob", 40)) do
	_size += 1
end
-- ▲ ReadonlyMap.size ▲
print("set:", _size)
print("split:", ("a,b".split(",")))
-- With a `this`, which would be called with a `:`.
list:push(5)
print("this:", table.concat(list, " "), Vector2.new(1, 2):mul(3))
-- What stands before runs once.
local asked = 0
local held = function()
	local _original = asked
	asked += 1
	return list
end
print("once:", (held().indexOf(2)), asked)
-- Luau has the methods of texts, which stay functions with a type of the program's.
local word = "abc"
local given = { "a", "b" }
local _exp_2 = word:sub(2)
local _self = word
local _result = _self.sub
if _result ~= nil then
	_result = _result(_self, 3)
end
print("a text:", _exp_2, _result, word.upper())
print("spread:", "%s and %s":format(unpack(given)))
print("taken:", typeof(word.sub))
local key = function()
	print("asked for lower")
	return "lower"
end
print("by a key:", "Ab"[key()]("Ab"))
-- A `push` of one's own is a function like others.
local own = {
	push = function(v)
		return v + 1
	end,
}
print("own:", (own.push(1)))
return nil
