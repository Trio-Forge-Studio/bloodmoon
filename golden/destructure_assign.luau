-- Compiled with roblox-ts v3.0.0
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
a, _, b = 1, 2, 3
a, b = b, a
if a == nil then
	a = 5
end
if b == nil then
	b = a
end
held.x, held.y = held.y, held.x
local _index = a + 1
all[1], all[_index] = all[a + 1], all[1]
local _original = a
a += 1
local _original_1 = b
b += 1
local _exp = all
local _original_2 = a
a += 1
local _index_1 = _original_2 + 1
local _exp_1 = all
local _original_3 = b
b += 1
local _index_2 = _original_3 + 1
_exp[_index_1], _exp_1[_index_2] = _original, _original_1
local _binding, _binding_1
_binding, _binding_1 = numbers(), point()
a = _binding[1]
b = _binding_1.x
local _binding_2
_binding_2 = numbers()
if _binding_2 == nil then
	_binding_2 = { 1, 2 }
end
a = _binding_2[1]
b = _binding_2[2]
local _binding_3
_binding_3 = held
if _binding_3 == nil then
	_binding_3 = point()
end
a = _binding_3.x
local _exp_2 = point()
local _exp_3 = numbers()
local _index_3 = a + 1
_exp_2.x, _exp_3[_index_3] = a, b
-- Anything else goes through a variable.
local _binding_4 = numbers()
a = _binding_4[1]
b = _binding_4[2]
local _binding_5 = all
a = _binding_5[1]
b = _binding_5[3]
local _binding_6 = all
a = _binding_6[1]
if a == nil then
	a = 1
end
b = _binding_6[2]
if b == nil then
	local _original_4 = a
	a += 1
	b = _original_4
end
local _binding_7 = grid
local _binding_8 = _binding_7[1]
a = _binding_8[1]
b = _binding_8[2]
local _binding_9 = _binding_7[2]
all[1] = _binding_9[2]
local _binding_10 = all
held.x = _binding_10[1]
if held.x == nil then
	held.x = 1
end
local _exp_4 = held.inner.list
local _index_4 = a + 1
_exp_4[_index_4] = _binding_10[2]
if _exp_4[_index_4] == nil then
	_exp_4[_index_4] = 2
end
local _binding_11 = all
local _exp_5 = point()
_exp_5.x = _binding_11[1]
if _exp_5.x == nil then
	_exp_5.x = b
end
local _binding_12 = all
local _exp_6 = numbers()
local _index_5 = a + 2
_exp_6[_index_5] = _binding_12[1]
if _exp_6[_index_5] == nil then
	_exp_6[_index_5] = b
end
numbers()[1] = _binding_12[2]
local _binding_13 = held
a = _binding_13.x
b = _binding_13.y
local _binding_14 = held
a = _binding_14.x
maybe = _binding_14.tag
local _binding_15 = _binding_14.inner
all = _binding_15.list
local _binding_16 = held
held.y = _binding_16.x
held.x = _binding_16.y
local _binding_17 = held
text = _binding_17.tag
if text == nil then
	text = "none"
end
local _binding_18 = point()
local _binding_19 = _binding_18.inner
local _binding_20 = _binding_19.list
a = _binding_20[1]
b = _binding_20[2]
if b == nil then
	b = 3
end
text = _binding_19.name
if text == nil then
	text = key()
end
local _binding_21 = dict
a = _binding_21[key()]
local _binding_22 = dict
a = _binding_22["a" .. key()]
b = _binding_22["b c"]
local _exp_7 = all
local _original_4 = a
a += 1
_exp_7[_original_4 + 1] = _binding_22.d
local _binding_23 = all
a = _binding_23[0]
b = _binding_23[1]
local _binding_24 = all
a = _binding_24[a + 1]
b = _binding_24[a + 2]
do
	local x
	local y
	local tag
	local _binding_25 = held
	x = _binding_25.x
	y = _binding_25.y
	tag = _binding_25.tag
	local _binding_26 = held
	x = _binding_26.x
	y = _binding_26.y
	tag = _binding_26.tag
	if tag == nil then
		tag = "t"
	end
	print(x, y, tag)
end
-- Empty patterns.
local _1 = { 1 }
numbers()
local _2 = all
local _3 = held
point()
-- The value of the whole is the value on the right.
local _binding_25 = { b, a }
a = _binding_25[1]
b = _binding_25[2]
all = _binding_25
local _binding_26 = all
a = _binding_26[1]
b = _binding_26[2]
print(_binding_26)
local _binding_27 = held
a = _binding_27.x
b = _binding_27.y
print(_binding_27)
local _binding_28 = numbers()
a = _binding_28[1]
local kept = _binding_28
local _binding_29 = point()
a = _binding_29.x
local whole = _binding_29
print(all, held)
local _exp_8 = a
local _binding_30 = { b, a }
a = _binding_30[1]
b = _binding_30[2]
print(_exp_8, _binding_30, b)
local _original_5 = a
a += 1
local _binding_31 = held
a = _binding_31.x
print(_original_5, _binding_31, a)
local _binding_32 = all
a = _binding_32[1]
if #_binding_32 > 0 then
	print(a)
end
all = numbers()
local _binding_33 = all
a = _binding_33[1]
b = _binding_33[2]
all = _binding_33
local _binding_34 = { b, a }
a = _binding_34[1]
b = _binding_34[2]
local _binding_35 = _binding_34
a = _binding_35[1]
b = _binding_35[2]
local run = function()
	local _binding_36 = all
	a = _binding_36[1]
	b = _binding_36[2]
	return _binding_36
end
local quiet = function()
	local _binding_36 = { b, a }
	a = _binding_36[1]
	b = _binding_36[2]
	return nil
end
local _result
if a > 1 then
	local _binding_36 = all
	a = _binding_36[1]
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
	local _binding_36 = held
	a = _binding_36.x
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			local _binding_37 = point()
			a = _binding_37.x
		else
			_shouldIncrement = true
		end
		if not (a < 3) then
			break
		end
		print(a)
	end
end
for _4, _binding_36 in grid do
	a = _binding_36[1]
	b = _binding_36[2]
	print(a, b)
end
for _4, _binding_36 in grid do
	a = _binding_36[1]
	if a == nil then
		a = 1
	end
	all[b + 1] = _binding_36[2]
	print(a, b)
end
for _4, _binding_36 in { held } do
	a = _binding_36.x
	text = _binding_36.tag
	if text == nil then
		text = "u"
	end
	print(a)
end
for _4, _v in all do
	held.x = _v
	print(held.x)
end
local _exp_9 = all
local _original_6 = a
a += 1
for _4, _v in { 1, 2 } do
	_exp_9[_original_6 + 1] = _v
	print(a)
end
return {
	kept = kept,
	whole = whole,
	run = run,
	quiet = quiet,
}
