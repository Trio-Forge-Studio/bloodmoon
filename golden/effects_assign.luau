-- Compiled with roblox-ts v3.0.0
local function compound()
	i += 1
	i += n()
	local _original = i
	i += 1
	i += _original
	j += 1
	i += j
	local _original_1 = i
	i += 1
	local _original_2 = i
	i += 1
	i = _original_1 + _original_2
	local _exp = i
	local _original_3 = i
	i += 1
	i = _exp + _original_3
	local _original_4 = j
	j -= 1
	i -= _original_4
	i *= 2
	i /= 2
	i %= 3
	i ^= 2
	i = bit32.bor(i, 1)
	local _readable = i
	local _original_5 = i
	i += 1
	i = bit32.band(_readable, _original_5)
	i = bit32.bxor(i, n())
	i = bit32.lshift(i, 2)
	local _readable_1 = i
	j = 3
	i = bit32.arshift(_readable_1, j)
	i = bit32.rshift(i, 1)
	str ..= "a"
	str ..= tostring(i)
	str ..= tostring(b())
	local _original_6 = i
	i += 1
	str ..= tostring(_original_6)
	o.x += 1
	o.x = bit32.bor(o.x, 1)
	local _readable_2 = o.x
	local _original_7 = i
	i += 1
	o.x = bit32.bor(_readable_2, _original_7)
	o.s ..= tostring(i)
	objOf().x += 1
	local _original_8 = i
	i += 1
	objOf().x += _original_8
	local _exp_1 = objOf()
	_exp_1.x = bit32.bor(_exp_1.x, 1)
	local _exp_2 = objOf()
	local _readable_3 = _exp_2.x
	local _original_9 = i
	i += 1
	_exp_2.x = bit32.bor(_readable_3, _original_9)
	objOf().list[n() + 1] += 1
	local _exp_3 = objOf().list
	local _original_10 = i
	i += 1
	local _original_11 = i
	i += 1
	_exp_3[_original_10 + 1] += _original_11
	local _exp_4 = objOf().list
	local _original_12 = i
	i += 1
	local _index = _original_12 + 1
	local _readable_4 = _exp_4[_index]
	local _original_13 = i
	i += 1
	_exp_4[_index] = bit32.bor(_readable_4, _original_13)
	local _original_14 = i
	i += 1
	arr[i + 1] = _original_14
	local _original_15 = i
	i += 1
	arr[_original_15 + 1] = i
	local _original_16 = i
	i += 1
	local _original_17 = i
	i += 1
	arr[_original_16 + 1] = _original_17
	local _original_18 = i
	i += 1
	local _exp_5 = arr
	local _original_19 = i
	i += 1
	arr[_original_18 + 1] += _exp_5[_original_19 + 1]
	arr[n() + 1] = n()
	local _exp_6 = grid
	local _original_20 = i
	i += 1
	local _exp_7 = _exp_6[_original_20 + 1]
	local _original_21 = i
	i += 1
	local _original_22 = i
	i += 1
	_exp_7[_original_21 + 1] = _original_22
	local _exp_8 = grid[j + 1]
	local _index_1 = i + 1
	_exp_8[_index_1] = 3
	grid[i + 1][j + 1] = _exp_8[_index_1]
	local _exp_9 = grid
	local _original_23 = i
	i += 1
	local _exp_10 = _exp_9[_original_23 + 1]
	local _index_2 = j + 1
	if _exp_10[_index_2] == nil then
		local _original_24 = i
		i += 1
		_exp_10[_index_2] = _original_24
	end
end
local function values()
	i += 1
	local a = i
	i = bit32.bor(i, 1)
	local c = i
	local _exp = objOf()
	_exp.x += 1
	local d = _exp.x
	local _exp_1 = objOf()
	_exp_1.x = bit32.bor(_exp_1.x, 1)
	local e = _exp_1.x
	local _exp_2 = objOf().list
	local _original = i
	i += 1
	local _index = _original + 1
	local _original_1 = i
	i += 1
	_exp_2[_index] += _original_1
	local f = _exp_2[_index]
	local _exp_3 = objOf().list
	local _original_2 = i
	i += 1
	local _index_1 = _original_2 + 1
	local _readable = _exp_3[_index_1]
	local _original_3 = i
	i += 1
	_exp_3[_index_1] = bit32.bor(_readable, _original_3)
	local g = _exp_3[_index_1]
	j = 3
	i = j
	o.x = i
	local h = o.x
	local _exp_4 = i
	i += 1
	local _exp_5 = i
	local _exp_6 = i
	local _original_4 = i
	i += 1
	local _exp_7 = i
	i += 1
	local _exp_8 = i
	local _original_5 = i
	i -= 1
	i -= 1
	local k = { _exp_4, _exp_5, _exp_6, _original_4, _exp_7, _exp_8, _original_5, i }
	local _object = {
		a = i,
	}
	local _left = "b"
	i += 2
	_object[_left] = i
	_object.c = i
	local _original_6 = i
	i += 1
	local _left_1 = _original_6
	_object[_left_1] = i
	local _left_2 = `{i}`
	local _original_7 = i
	i += 1
	_object[_left_2] = _original_7
	local l = _object
	i = 3
	local p = i + i
	local _exp_9 = i
	i = 3
	local q = _exp_9 + i
	local _exp_10 = i
	i = 3
	local r = _exp_10 + i + i
	local _exp_11 = n()
	i += 1
	local t = _exp_11 + i * n()
	local _exp_12 = i
	i += 1
	local u = `{_exp_12}{i}{i}`
	local _exp_13 = arr
	i += 1
	local v = _exp_13[i + 1]
	local _exp_14 = arr[i + 1]
	local _exp_15 = arr
	i += 1
	local w = _exp_14 + _exp_15[i + 1]
	arr[1] = 1
	local x = (arr[1]) == arr[1]
	return { a, c, d, e, f, g, h, k, l, p, q, r, t, u, v, w, x }
end
local function logical()
	if mb == nil then
		mb = 1
	end
	if mb == nil then
		local _original = i
		i += 1
		mb = _original
	end
	local _condition = mb
	if not (mb ~= 0 and mb == mb and mb) then
		_condition = 1
	end
	mb = _condition
	local _condition_1 = mb
	if mb ~= 0 and mb == mb and mb then
		_condition_1 = mb + 1
	end
	mb = _condition_1
	if ms == nil then
		ms = "a"
	end
	local _condition_2 = ms
	if not (ms ~= "" and ms) then
		_condition_2 = s()
	end
	ms = _condition_2
	local _condition_3 = ms
	if ms ~= "" and ms then
		_condition_3 = ms .. s()
	end
	ms = _condition_3
	local _condition_4 = flag
	if not flag then
		_condition_4 = b()
	end
	flag = _condition_4
	local _condition_5 = flag
	if flag then
		_condition_5 = b()
	end
	flag = _condition_5
	local _condition_6 = flag
	if not flag then
		local _original = i
		i += 1
		_condition_6 = _original > 1
	end
	flag = _condition_6
	if o.o == nil then
		o.o = 1
	end
	local _condition_7 = o.o
	local _value = o.o
	if not (_value ~= 0 and _value == _value and _value) then
		local _original = i
		i += 1
		_condition_7 = _original
	end
	o.o = _condition_7
	local _condition_8 = o.o
	local _value_1 = o.o
	if _value_1 ~= 0 and _value_1 == _value_1 and _value_1 then
		_condition_8 = n()
	end
	o.o = _condition_8
	local _exp = o.inner
	if _exp.z == nil then
		_exp.z = s()
	end
	local _exp_1 = objOf()
	if _exp_1.o == nil then
		_exp_1.o = 1
	end
	local _exp_2 = objOf()
	local _condition_9 = _exp_2.o
	local _value_2 = _exp_2.o
	if not (_value_2 ~= 0 and _value_2 == _value_2 and _value_2) then
		_condition_9 = 1
	end
	_exp_2.o = _condition_9
	local _exp_3 = objOf()
	local _condition_10 = _exp_3.o
	local _value_3 = _exp_3.o
	if _value_3 ~= 0 and _value_3 == _value_3 and _value_3 then
		local _original = i
		i += 1
		_condition_10 = _original
	end
	_exp_3.o = _condition_10
	local _exp_4 = objOf().inner
	local _condition_11 = _exp_4.z
	local _value_4 = _exp_4.z
	if not (_value_4 ~= "" and _value_4) then
		_condition_11 = s()
	end
	_exp_4.z = _condition_11
	local _index = s()
	if m[_index] == nil then
		m[_index] = 1
	end
	if m[str] == nil then
		local _original = i
		i += 1
		m[str] = _original
	end
	str ..= "a"
	local _condition_12 = m[str]
	local _value_5 = m[str]
	if not (_value_5 ~= 0 and _value_5 == _value_5 and _value_5) then
		local _original = i
		i += 1
		_condition_12 = _original
	end
	m[str] = _condition_12
	local _condition_13 = m.a
	local _value_6 = m.a
	if _value_6 ~= 0 and _value_6 == _value_6 and _value_6 then
		_condition_13 = 2
	end
	m.a = _condition_13
	if mb == nil then
		mb = 1
	end
	local a = mb
	local _condition_14 = mb
	if not (mb ~= 0 and mb == mb and mb) then
		local _original = i
		i += 1
		_condition_14 = _original
	end
	mb = _condition_14
	local c = mb
	local _condition_15 = o.o
	local _value_7 = o.o
	if _value_7 ~= 0 and _value_7 == _value_7 and _value_7 then
		_condition_15 = 3
	end
	o.o = _condition_15
	local _condition_16 = (o.o)
	if _condition_16 == nil then
		_condition_16 = 4
	end
	local d = _condition_16
	local _exp_5 = objOf()
	if _exp_5.o == nil then
		local _original = i
		i += 1
		_exp_5.o = _original
	end
	local e = (_exp_5.o)
	local _exp_6 = i
	if m[str] == nil then
		m[str] = i
	end
	local f = { _exp_6, m[str], i }
	local _condition_17 = flag
	if not flag then
		_condition_17 = b()
	end
	flag = _condition_17
	local _condition_18 = flag
	if _condition_18 then
		_condition_18 = b()
	end
	local g = _condition_18
	local _condition_19 = flag
	if flag then
		_condition_19 = b()
	end
	flag = _condition_19
	if flag then
		print(1)
	end
	while true do
		local _condition_20 = mb
		if not (mb ~= 0 and mb == mb and mb) then
			_condition_20 = n()
		end
		mb = _condition_20
		if not (mb ~= 0 and mb == mb and mb) then
			break
		end
		break
	end
	return { a, c, d, e, f, g }
end
local function steps()
	i += 1
	i += 1
	objOf().x += 1
	objOf().x += 1
	local _exp = objOf().list
	local _original = i
	i += 1
	_exp[_original + 1] += 1
	local _original_1 = i
	i += 1
	arr[_original_1 + 1] -= 1
	local _exp_1 = objOf()
	local _original_2 = _exp_1.x
	_exp_1.x += 1
	local a = _original_2
	local _exp_2 = objOf()
	_exp_2.x += 1
	local c = _exp_2.x
	local _exp_3 = objOf().list
	local _original_3 = i
	i += 1
	local _index = _original_3 + 1
	local _original_4 = _exp_3[_index]
	_exp_3[_index] += 1
	local d = _original_4
	local _exp_4 = objOf().list
	local _original_5 = i
	i += 1
	local _index_1 = _original_5 + 1
	_exp_4[_index_1] -= 1
	local e = _exp_4[_index_1]
	local _original_6 = i
	i += 1
	i += 1
	local f = _original_6 + i
	local _original_7 = i
	i -= 1
	local _original_8 = i
	i -= 1
	local g = _original_7 - _original_8
	local _original_9 = i
	i += 1
	local h = -_original_9
	local _original_10 = i
	i += 1
	local k = not (_original_10 > 1)
	local _exp_5 = arr
	local _original_11 = i
	i += 1
	local _exp_6 = _exp_5[_original_11 + 1]
	local _exp_7 = arr
	i += 1
	return { a, c, d, e, f, g, h, k, _exp_6, _exp_7[i + 1] }
end
local function wrapped()
	i += 1
	o.x += 1
	o.x = bit32.bor(o.x, 1)
	objOf().x = bit32.bor(objOf().x, 1)
	objOf().x += 1
	objOf().o += 1
	objOf().o = bit32.bor(objOf().o, 1)
	local _exp = objOf().list
	local _original = i
	i += 1
	_exp[_original + 1] += 1
	local _exp_1 = objOf().list
	local _original_1 = i
	i += 1
	_exp_1[_original_1 + 1] = 1
	(objOf()).x = 1
	o.o += 1
	m.a += 1
	m[str] += 1
	local _exp_2 = m
	str ..= "x"
	_exp_2[str] = bit32.bor(_exp_2[str], 1)
	if m[str] == nil then
		m[str] = 1
	end
	if objOf().o == nil then
		objOf().o = 1
	end
	local _original_2 = objOf().x
	objOf().x += 1
	local a = _original_2
	objOf().x += 1
	local c = { objOf().x }
	return { a, c }
end
return {
	compound = compound,
	values = values,
	logical = logical,
	steps = steps,
	wrapped = wrapped,
}
