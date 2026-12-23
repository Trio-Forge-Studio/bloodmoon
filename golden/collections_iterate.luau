-- Compiled with roblox-ts v3.0.0
local i = 0
for v in s do
	print(v)
end
for _binding in tuples do
	local a = _binding[1]
	local b = _binding[2]
	print(a, b)
end
for x in ws do
	print(x)
end
for c in string.gmatch(text, utf8.charpattern) do
	print(c)
end
for c in string.gmatch("abc", utf8.charpattern) do
	print(c)
end
for f in iter do
	print(f)
end
for f in getIter() do
	if f > 1 then
		continue
	end
	print(f)
end
for k, v in m do
	print(k, v)
end
for k in m do
	print(k)
end
for _, v in m do
	print(v)
end
for _ in m do
	print("none")
end
for k, v in m do
	if v == nil then
		v = 3
	end
	print(k, v)
end
for k, _binding in pairsMap do
	local a = _binding[1]
	local b = _binding[2]
	print(k, a, b)
end
for k, _binding in objects do
	local x = _binding.x
	local y = _binding.y
	if y == nil then
		y = 2
	end
	print(k, x, y)
end
for k, v in getMap() do
	print(k, v)
end
for k, v in wm do
	print(k, v)
end
for _k, _v in m do
	local entry = { _k, _v }
	print(entry[1], entry[2])
end
for k, v in m do
	v += 1
	print(k, v)
end
for _result in gen().next do
	if _result.done then
		break
	end
	local x = _result.value
	print(x)
end
for _result in g.next do
	if _result.done then
		break
	end
	local _binding = _result.value
	local x = _binding.x
	print(x)
end
local n = 0
local entry
local box = {
	n = 0,
}
for _v in s do
	n = _v
	print(n)
end
for _v in s do
	box.n = _v
	print(box.n)
end
for _result in gen().next do
	if _result.done then
		break
	end
	n = _result.value
	print(n)
end
for _k, _v in m do
	entry = { _k, _v }
	print(entry)
end
for _, v in xs do
	print(v)
end
for x = 1, 10 do
	print(x)
end
for x = 1, 10, 2 do
	print(x)
end
for x = 10, 1, -1 or 1 do
	print(x)
end
for x = 1, 10 do
	print(x)
end
for x = i, i + 5, i or 1 do
	print(x)
end
local _original = i
i += 1
local _exp = #xs
local _original_1 = i
i += 1
for x = _original, _exp, _original_1 or 1 do
	print(x)
end
for _v = 1, 3 do
	n = _v
	print(n)
end
-- ▼ ReadonlySet.size ▼
local _size = 0
for _ in s do
	_size += 1
end
-- ▲ ReadonlySet.size ▲
for x = 1, _size do
	if x > 2 then
		break
	end
	print(x)
end
local _array = {}
local _length = #_array
for _v in s do
	_length += 1
	_array[_length] = _v
end
local a1 = _array
local _array_1 = {}
local _length_1 = #_array_1
for _k, _v in m do
	_length_1 += 1
	_array_1[_length_1] = { _k, _v }
end
local a2 = _array_1
local _array_2 = {}
local _length_2 = #_array_2
for _char in string.gmatch(text, utf8.charpattern) do
	_length_2 += 1
	_array_2[_length_2] = _char
end
local a3 = _array_2
local _array_3 = {}
local _length_3 = #_array_3
for _result in iter do
	_length_3 += 1
	_array_3[_length_3] = _result
end
local a4 = _array_3
local _array_4 = {}
local _length_4 = #_array_4
for _result in gen().next do
	if _result.done then
		break
	end
	_length_4 += 1
	_array_4[_length_4] = _result.value
end
local a5 = _array_4
local _array_5 = {}
local _length_5 = #_array_5
for _k, _v in getMap() do
	_length_5 += 1
	_array_5[_length_5] = { _k, _v }
end
local a6 = _array_5
local _array_6 = { 1 }
local _length_6 = #_array_6
for _v in s do
	_length_6 += 1
	_array_6[_length_6] = _v
end
_array_6[_length_6 + 1] = 2
local b1 = _array_6
local _array_7 = { 1, 2 }
local _length_7 = #_array_7
for _k, _v in m do
	_length_7 += 1
	_array_7[_length_7] = { _k, _v }
end
for _k, _v in m do
	_length_7 += 1
	_array_7[_length_7] = { _k, _v }
end
_array_7[_length_7 + 1] = { "x", 3 }
local b2 = _array_7
local _array_8 = { "a" }
local _length_8 = #_array_8
for _char in string.gmatch(text, utf8.charpattern) do
	_length_8 += 1
	_array_8[_length_8] = _char
end
_array_8[_length_8 + 1] = "b"
_length_8 += 1
for _char in string.gmatch(text, utf8.charpattern) do
	_length_8 += 1
	_array_8[_length_8] = _char
end
_array_8[_length_8 + 2] = "c"
_array_8[_length_8 + 3] = "d"
local b3 = _array_8
local _array_9 = {}
local _length_9 = #_array_9
local _xsLength = #xs
table.move(xs, 1, _xsLength, _length_9 + 1, _array_9)
_length_9 += _xsLength
for _v in s do
	_length_9 += 1
	_array_9[_length_9] = _v
end
_array_9[_length_9 + 1] = 1
local _xsLength_1 = #xs
table.move(xs, 1, _xsLength_1, _length_9 + 2, _array_9)
_length_9 += _xsLength_1
_length_9 += 1
for _v in s do
	_length_9 += 1
	_array_9[_length_9] = _v
end
local b4 = _array_9
local _array_10 = {}
local _length_10 = #_array_10
for _v in s do
	_length_10 += 1
	_array_10[_length_10] = _v
end
local _original_2 = i
i += 1
_array_10[_length_10 + 1] = _original_2
_length_10 += 1
for _result in gen().next do
	if _result.done then
		break
	end
	_length_10 += 1
	_array_10[_length_10] = _result.value
end
local _original_3 = i
i += 1
_array_10[_length_10 + 2] = _original_3
local b5 = _array_10
local _array_11 = { 1 }
local _length_11 = #_array_11
for _result in gen().next do
	if _result.done then
		break
	end
	_length_11 += 1
	_array_11[_length_11] = _result.value
end
_array_11[_length_11 + 1] = 2
_length_11 += 1
for _result in getIter() do
	_length_11 += 1
	_array_11[_length_11] = _result
end
_array_11[_length_11 + 2] = 3
local b6 = _array_11
local _array_12 = {}
local _length_12 = 0
for _v in s do
	_length_12 += 1
	_array_12[_length_12] = _v
end
many(unpack(_array_12))
local _array_13 = {}
local _length_13 = 0
for _k, _v in m do
	_length_13 += 1
	_array_13[_length_13] = { _k, _v }
end
many(1, unpack(_array_13))
local _original_4 = i
i += 1
local _exp_1 = i
local _array_14 = {}
local _length_14 = 0
for _char in string.gmatch(text, utf8.charpattern) do
	_length_14 += 1
	_array_14[_length_14] = _char
end
many(_original_4, _exp_1, unpack(_array_14))
local _array_15 = {}
local _length_15 = 0
for _result in gen().next do
	if _result.done then
		break
	end
	_length_15 += 1
	_array_15[_length_15] = _result.value
end
many(unpack(_array_15))
local _array_16 = {}
local _length_16 = 0
for _result in getIter() do
	_length_16 += 1
	_array_16[_length_16] = _result
end
many(unpack(_array_16))
local _array_17 = {}
local _length_17 = 0
for _v in s do
	_length_17 += 1
	_array_17[_length_17] = _v
end
print(unpack(_array_17))
local _array_18 = {}
local _length_18 = #_array_18
for _v in s do
	_length_18 += 1
	_array_18[_length_18] = _v
end
local _exp_2 = #_array_18
local _array_19 = {}
local _length_19 = #_array_19
for _k, _v in m do
	_length_19 += 1
	_array_19[_length_19] = { _k, _v }
end
print(_exp_2, _array_19[1])
local function chained(sets, maps)
	for _, set in sets do
		for v in set do
			print(v)
		end
	end
	for map in maps do
		for name, set in map do
			for v in set do
				print(name, v)
			end
		end
	end
end
local function generic(set)
	for v in set do
		print(v)
	end
	local _array_20 = {}
	local _length_20 = #_array_20
	for _v in set do
		_length_20 += 1
		_array_20[_length_20] = _v
	end
	return _array_20
end
local function either(set)
	for v in set do
		print(v)
	end
end
chained({}, nil)
generic(s)
either(s)
return nil
