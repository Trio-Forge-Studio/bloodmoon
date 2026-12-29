-- Compiled with roblox-ts v3.0.0-dev-d850993
local a = 1
local b = 2
local text = ""
local maybe
local all = {}
local held = {
	x = 1,
	y = 2,
	inner = {
		list = {},
	},
}
-- Literals on the right are written straight across.
a, b = b, a
a, b = 1, 3
local _binding = a
a = if b == nil then 5 else b
if _binding == nil then
	_binding = a
end
b = _binding
held.x, held.y = held.y, held.x
local _binding_1 = all[a + 1]
local _binding_2 = all[1]
all[1] = _binding_1
all[a + 1] = _binding_2
local _original = a
a += 1
local _original_1 = b
b += 1
local _original_2 = a
a += 1
all[_original_2 + 1] = _original
local _original_3 = b
b += 1
all[_original_3 + 1] = _original_1
local _binding_3 = numbers()
local _binding_4 = point()
a = _binding_3[1]
b = _binding_4.x
local _binding_5 = numbers()
if _binding_5 == nil then
	_binding_5 = { 1, 2 }
end
a = _binding_5[1]
b = _binding_5[2]
local _binding_6 = held
if _binding_6 == nil then
	_binding_6 = point()
end
a = _binding_6.x
local _binding_7 = a
local _binding_8 = b
point().x = _binding_7
numbers()[a + 1] = _binding_8
-- Anything else goes through a variable.
local _binding_9 = numbers()
a = _binding_9[1]
b = _binding_9[2]
local _binding_10 = all
a = _binding_10[1]
b = _binding_10[3]
local _binding_11 = all
local _binding_12 = _binding_11[1]
if _binding_12 == nil then
	_binding_12 = 1
end
a = _binding_12
local _binding_13 = _binding_11[2]
if _binding_13 == nil then
	local _original_4 = a
	a += 1
	_binding_13 = _original_4
end
b = _binding_13
local _binding_14 = grid
local _binding_15 = _binding_14[1]
a = _binding_15[1]
b = _binding_15[2]
local _binding_16 = _binding_14[2]
all[1] = _binding_16[2]
local _binding_17 = all
local _binding_18 = _binding_17[1]
if _binding_18 == nil then
	_binding_18 = 1
end
held.x = _binding_18
local _exp = held.inner.list
local _index = a + 1
local _binding_19 = _binding_17[2]
if _binding_19 == nil then
	_binding_19 = 2
end
_exp[_index] = _binding_19
local _binding_20 = all
local _exp_1 = point()
local _binding_21 = _binding_20[1]
if _binding_21 == nil then
	_binding_21 = b
end
_exp_1.x = _binding_21
local _binding_22 = all
local _exp_2 = numbers()
local _index_1 = a + 2
local _binding_23 = _binding_22[1]
if _binding_23 == nil then
	_binding_23 = b
end
_exp_2[_index_1] = _binding_23
numbers()[1] = _binding_22[2]
local _binding_24 = held
a = _binding_24.x
b = _binding_24.y
local _binding_25 = held
a = _binding_25.x
maybe = _binding_25.tag
local _binding_26 = _binding_25.inner
all = _binding_26.list
local _binding_27 = held
held.y = _binding_27.x
held.x = _binding_27.y
text = held.tag
if text == nil then
	text = "none"
end
local _binding_28 = point()
local _binding_29 = _binding_28.inner
local _binding_30 = _binding_29.list
a = _binding_30[1]
local _binding_31 = _binding_30[2]
if _binding_31 == nil then
	_binding_31 = 3
end
b = _binding_31
local _binding_32 = _binding_29.name
if _binding_32 == nil then
	_binding_32 = key()
end
text = _binding_32
local _binding_33 = dict
local _key = key()
a = _binding_33[_key]
local _binding_34 = dict
local _key_1 = "a" .. key()
a = _binding_34[_key_1]
b = _binding_34["b c"]
local _original_4 = a
a += 1
all[_original_4 + 1] = _binding_34.d
local _binding_35 = all
a = _binding_35[1]
b = _binding_35[2]
local _binding_36 = all
local _key_2 = a
a = _binding_36[_key_2 + 1]
local _key_3 = a + 1
b = _binding_36[_key_3 + 1]
do
	local x
	local y
	local tag
	local _binding_37 = held
	x = _binding_37.x
	y = _binding_37.y
	tag = _binding_37.tag
	local _binding_38 = held
	x = _binding_38.x
	y = _binding_38.y
	local _binding_39 = _binding_38.tag
	if _binding_39 == nil then
		_binding_39 = "t"
	end
	tag = _binding_39
	print(x, y, tag)
end
-- Empty patterns.
local _ = { 1 }
numbers()
local _1 = all
local _2 = held
point()
-- The value of the whole is the value on the right.
local _binding_37 = { b, a }
a = _binding_37[1]
b = _binding_37[2]
all = _binding_37
local _binding_38 = all
a = _binding_38[1]
b = _binding_38[2]
print(_binding_38)
local _binding_39 = held
a = _binding_39.x
b = _binding_39.y
print(_binding_39)
local _binding_40 = numbers()
a = _binding_40[1]
local kept = _binding_40
local _binding_41 = point()
a = _binding_41.x
local whole = _binding_41
print(all, held)
local _exp_3 = a
local _binding_42 = { b, a }
a = _binding_42[1]
b = _binding_42[2]
print(_exp_3, _binding_42, b)
local _original_5 = a
a += 1
local _binding_43 = held
a = _binding_43.x
print(_original_5, _binding_43, a)
local _binding_44 = all
a = _binding_44[1]
if #_binding_44 > 0 then
	print(a)
end
all = numbers()
local _binding_45 = all
a = _binding_45[1]
b = _binding_45[2]
all = _binding_45
local _binding_46 = { b, a }
a = _binding_46[1]
b = _binding_46[2]
local _binding_47 = _binding_46
a = _binding_47[1]
b = _binding_47[2]
local run = function()
	local _binding_48 = all
	a = _binding_48[1]
	b = _binding_48[2]
	return _binding_48
end
local quiet = function()
	local _binding_48 = { b, a }
	a = _binding_48[1]
	b = _binding_48[2]
	return nil
end
local _result
if a > 1 then
	local _binding_48 = all
	a = _binding_48[1]
	_result = "yes"
else
	_result = "no"
end
maybe = _result
do
	a, b = 0, 1
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			a, b = a + 1, a
		else
			_shouldIncrement = true
		end
		if not (a < 3) then
			break
		end
		print(a, b)
	end
end
do
	a = held.x
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			a = point().x
		else
			_shouldIncrement = true
		end
		if not (a < 3) then
			break
		end
		print(a)
	end
end
for _3, _binding_48 in grid do
	a = _binding_48[1]
	b = _binding_48[2]
	print(a, b)
end
for _3, _binding_48 in grid do
	local _binding_49 = _binding_48[1]
	if _binding_49 == nil then
		_binding_49 = 1
	end
	a = _binding_49
	all[b + 1] = _binding_48[2]
	print(a, b)
end
for _3, _binding_48 in { held } do
	a = _binding_48.x
	local _binding_49 = _binding_48.tag
	if _binding_49 == nil then
		_binding_49 = "u"
	end
	text = _binding_49
	print(a)
end
for _3, _v in all do
	held.x = _v
	print(held.x)
end
for _3, _v in { 1, 2 } do
	local _original_6 = a
	a += 1
	all[_original_6 + 1] = _v
	print(a)
end
return {
	kept = kept,
	whole = whole,
	run = run,
	quiet = quiet,
}
