-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A list of Luau ends where nothing follows. JavaScript also counts places that hold `undefined`.
local nothing = nil
local made = table.create(3)
local ending = { 1, 2, nothing }
print("made for three:", #made)
print("ending in nothing:", #ending)
made[1] = 5
print("filled:", #made, made[1])
print("filled as it is made:", #table.create(3, 0))
local short = { 1 }
short[6] = 3
print("written far behind the end:", #short, short[6])
local count = function(...)
	local rest = { ... }
	return #rest
end
print("given nothing last:", count(1, nothing))
-- A list that is spread begins where the one before it ends.
local letters = { "b", "c" }
local none = nil
local show = function(name, got)
	return print(name, got[1], got[2], got[3], got[4])
end
local _array = { none }
local _length = #_array
table.move(letters, 1, #letters, _length + 1, _array)
show("nothing before a spread:", _array)
local _array_1 = { "a", none }
local _length_1 = #_array_1
table.move(letters, 1, #letters, _length_1 + 1, _array_1)
show("one, and nothing before a spread:", _array_1)
local _array_2 = {}
local _length_2 = #_array_2
local _array_3 = { "a", none }
local _Length = #_array_3
table.move(_array_3, 1, _Length, _length_2 + 1, _array_2)
_length_2 += _Length
_array_2[_length_2 + 1] = "z"
show("nothing at the end of what is spread:", _array_2)
-- These come out right.
local _array_4 = { none, "a" }
local _length_3 = #_array_4
table.move(letters, 1, #letters, _length_3 + 1, _array_4)
show("nothing, but not right before it:", _array_4)
local _array_5 = {}
local _length_4 = #_array_5
local _lettersLength = #letters
table.move(letters, 1, _lettersLength, _length_4 + 1, _array_5)
_length_4 += _lettersLength
_array_5[_length_4 + 1] = none
_array_5[_length_4 + 2] = "a"
show("nothing after a spread:", _array_5)
show("without a spread:", { none, "a", none, "b" })
local _array_6 = {}
local _length_5 = #_array_6
local _condition = none
if _condition == nil then
	_condition = ""
end
_array_6[_length_5 + 1] = _condition
table.move(letters, 1, #letters, _length_5 + 2, _array_6)
show("a text for nothing:", _array_6)
return nil
