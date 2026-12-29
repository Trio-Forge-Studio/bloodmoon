-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `pairs` gives `next` and what it goes over, which only a `for` hands on: a list spread from it, and a loop into a variable of before.
local ages = {
	ada = 36,
}
local list = { 7, 8 }
local _array = {}
local _length = #_array
for _element, _element_1 in pairs(ages) do
	_length += 1
	_array[_length] = { _element, _element_1 }
end
print("alone:", _array)
local _array_1 = { { "zoe", 1 } }
local _length_1 = #_array_1
for _element, _element_1 in pairs(ages) do
	_length_1 += 1
	_array_1[_length_1] = { _element, _element_1 }
end
_array_1[_length_1 + 1] = { "bob", 2 }
print("among others:", #_array_1)
local _array_2 = {}
local _length_2 = #_array_2
for _element, _element_1 in pairs(ages) do
	_length_2 += 1
	_array_2[_length_2] = { _element, _element_1 }
end
for _element, _element_1 in pairs(ages) do
	_length_2 += 1
	_array_2[_length_2] = { _element, _element_1 }
end
print("after another:", #_array_2)
local _array_3 = {}
local _length_3 = #_array_3
for _element, _element_1 in pairs(list) do
	_length_3 += 1
	_array_3[_length_3] = { _element, _element_1 }
end
print("of a list:", _array_3)
local _array_4 = {}
local _length_4 = #_array_4
for _element, _element_1 in ipairs(list) do
	_length_4 += 1
	_array_4[_length_4] = { _element, _element_1 }
end
print("ipairs:", _array_4)
local count = function(...)
	local all = { ... }
	return #all
end
local _array_5 = {}
local _length_5 = 0
for _element, _element_1 in pairs(list) do
	_length_5 += 1
	_array_5[_length_5] = { _element, _element_1 }
end
print("as arguments:", count(unpack(_array_5)))
local pair
for _element, _element_1 in pairs(ages) do
	pair = { _element, _element_1 }
	print("into a variable:", pair[1], pair[2])
end
-- Any other that a call gives, but for one that can be called in several ways: which of them counts is not looked for.
local _array_6 = {}
local _length_6 = #_array_6
for _element, _element_1 in string.gmatch("a1b2", "(%a)(%d)") do
	_length_6 += 1
	_array_6[_length_6] = { _element, _element_1 }
end
print("a call:", _array_6)
local _array_7 = {}
local _length_7 = #_array_7
local _iterFunc = string.gmatch("ab", "(.)(.)")
while true do
	local _results = { _iterFunc() }
	if _results[1] == nil then
		break
	end
	_length_7 += 1
	_array_7[_length_7] = _results
end
print("in several ways:", _array_7)
-- More values than a function of Luau has variables.
local _array_8 = {}
local _length_8 = #_array_8
local _iterFunc_1 = wide()
while true do
	local _results = { _iterFunc_1() }
	if _results[1] == nil then
		break
	end
	_length_8 += 1
	_array_8[_length_8] = _results
end
print("many:", #_array_8)
-- One that is no call may be a function of the program, which a `for` would give arguments.
local at = 0
local counted = (function(_, before)
	if before == nil then
		before = 0
	end
	at += 1
	return if at <= 2 then at else nil, before
end)
-- Only JavaScript needs an iterator for it. Luau has no `Symbol`, and the key is taken as a string so that the line stays stock's.
if Symbol then
	local key = Symbol.iterator
	counted[key] = function()
		return TS.generator(function()
			coroutine.yield({ counted() })
			coroutine.yield({ counted() })
		end)
	end
end
local _array_9 = {}
local _length_9 = #_array_9
local _iterFunc_2 = counted
while true do
	local _results = { _iterFunc_2() }
	if _results[1] == nil then
		break
	end
	_length_9 += 1
	_array_9[_length_9] = _results
end
print("of the program:", _array_9)
local _array_10 = {}
local _length_10 = #_array_10
local _iterFunc_3 = steps
while true do
	local _results = { _iterFunc_3() }
	if _results[1] == nil then
		break
	end
	_length_10 += 1
	_array_10[_length_10] = _results
end
print("given:", _array_10)
local step
local _steps = steps
while true do
	local _v = { _steps() }
	if _v[1] == nil then
		break
	end
	step = _v
	print("given, into a variable:", step[1], step[2])
end
-- The second value may be missing.
local _array_11 = {}
local _length_11 = #_array_11
local _iterFunc_4 = partly
while true do
	local _results = { _iterFunc_4() }
	if _results[1] == nil then
		break
	end
	_length_11 += 1
	_array_11[_length_11] = _results
end
print("partly:", _array_11)
return nil
