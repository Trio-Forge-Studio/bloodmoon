-- Compiled with roblox-ts v3.0.0-dev-d850993
local function compound()
	i += 1
	local _readable = i
	i = _readable + n()
	local _readable_1 = i
	local _original = i
	i += 1
	i = _readable_1 + _original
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
	local _readable_2 = i
	local _original_5 = i
	i += 1
	i = bit32.band(_readable_2, _original_5)
	local _readable_3 = i
	i = bit32.bxor(_readable_3, n())
	i = bit32.lshift(i, 2)
	j = 3
	i = bit32.arshift(i, j)
	i = bit32.rshift(i, 1)
	str ..= "a"
	str ..= tostring(i)
	local _readable_4 = str
	str = _readable_4 .. tostring(b())
	local _original_6 = i
	i += 1
	str ..= tostring(_original_6)
	o.x += 1
	o.x = bit32.bor(o.x, 1)
	local _readable_5 = o.x
	local _original_7 = i
	i += 1
	o.x = bit32.bor(_readable_5, _original_7)
	o.s ..= tostring(i)
	objOf().x += 1
	local _exp_1 = objOf()
	local _readable_6 = _exp_1.x
	local _original_8 = i
	i += 1
	_exp_1.x = _readable_6 + _original_8
	local _exp_2 = objOf()
	_exp_2.x = bit32.bor(_exp_2.x, 1)
	local _exp_3 = objOf()
	local _readable_7 = _exp_3.x
	local _original_9 = i
	i += 1
	_exp_3.x = bit32.bor(_readable_7, _original_9)
	objOf().list[n() + 1] += 1
	local _exp_4 = objOf().list
	local _original_10 = i
	i += 1
	local _index = _original_10 + 1
	local _readable_8 = _exp_4[_index]
	local _original_11 = i
	i += 1
	_exp_4[_index] = _readable_8 + _original_11
	local _exp_5 = objOf().list
	local _original_12 = i
	i += 1
	local _index_1 = _original_12 + 1
	local _readable_9 = _exp_5[_index_1]
	local _original_13 = i
	i += 1
	_exp_5[_index_1] = bit32.bor(_readable_9, _original_13)
	local _index_2 = i + 1
	local _original_14 = i
	i += 1
	arr[_index_2] = _original_14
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
	local _index_3 = _original_18 + 1
	local _readable_10 = arr[_index_3]
	local _original_19 = i
	i += 1
	arr[_index_3] = _readable_10 + arr[_original_19 + 1]
	arr[n() + 1] = n()
	local _original_20 = i
	i += 1
	local _exp_6 = grid[_original_20 + 1]
	local _original_21 = i
	i += 1
	local _original_22 = i
	i += 1
	_exp_6[_original_21 + 1] = _original_22
	local _exp_7 = grid[i + 1]
	local _index_4 = j + 1
	local _exp_8 = grid[j + 1]
	local _index_5 = i + 1
	_exp_8[_index_5] = 3
	_exp_7[_index_4] = _exp_8[_index_5]
	local _original_23 = i
	i += 1
	local _exp_9 = grid[_original_23 + 1]
	local _index_6 = j + 1
	if _exp_9[_index_6] == nil then
		local _original_24 = i
		i += 1
		_exp_9[_index_6] = _original_24
	end
end
local function values()
	i += 1
	local a = i
	i = bit32.bor(i, 1)
	local c = i
	local _exp = objOf()
	local _result = _exp.x + 1
	_exp.x = _result
	local d = _result
	local _exp_1 = objOf()
	local _result_1 = bit32.bor(_exp_1.x, 1)
	_exp_1.x = _result_1
	local e = _result_1
	local _exp_2 = objOf().list
	local _original = i
	i += 1
	local _index = _original + 1
	local _readable = _exp_2[_index]
	local _original_1 = i
	i += 1
	local _result_2 = _readable + _original_1
	_exp_2[_index] = _result_2
	local f = _result_2
	local _exp_3 = objOf().list
	local _original_2 = i
	i += 1
	local _index_1 = _original_2 + 1
	local _readable_1 = _exp_3[_index_1]
	local _original_3 = i
	i += 1
	local _result_3 = bit32.bor(_readable_1, _original_3)
	_exp_3[_index_1] = _result_3
	local g = _result_3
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
	local _left_3 = i
	local t = _exp_11 + _left_3 * n()
	local _exp_12 = i
	i += 1
	local u = `{_exp_12}{i}{i}`
	i += 1
	local v = arr[i + 1]
	local _exp_13 = arr[i + 1]
	i += 1
	local w = _exp_13 + arr[i + 1]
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
	if not (mb ~= 0 and mb == mb and mb) then
		mb = 1
	end
	if mb ~= 0 and mb == mb and mb then
		mb = mb + 1
	end
	if ms == nil then
		ms = "a"
	end
	if not (ms ~= "" and ms) then
		ms = s()
	end
	if ms ~= "" and ms then
		local _left = ms
		ms = _left .. s()
	end
	if not flag then
		flag = b()
	end
	if flag then
		flag = b()
	end
	if not flag then
		local _original = i
		i += 1
		flag = _original > 1
	end
	if o.o == nil then
		o.o = 1
	end
	local _value = o.o
	if not (_value ~= 0 and _value == _value and _value) then
		local _original = i
		i += 1
		o.o = _original
	end
	local _value_1 = o.o
	if _value_1 ~= 0 and _value_1 == _value_1 and _value_1 then
		o.o = n()
	end
	local _exp = o.inner
	if _exp.z == nil then
		_exp.z = s()
	end
	local _exp_1 = objOf()
	if _exp_1.o == nil then
		_exp_1.o = 1
	end
	local _exp_2 = objOf()
	local _value_2 = _exp_2.o
	if not (_value_2 ~= 0 and _value_2 == _value_2 and _value_2) then
		_exp_2.o = 1
	end
	local _exp_3 = objOf()
	local _value_3 = _exp_3.o
	if _value_3 ~= 0 and _value_3 == _value_3 and _value_3 then
		local _original = i
		i += 1
		_exp_3.o = _original
	end
	local _exp_4 = objOf().inner
	local _value_4 = _exp_4.z
	if not (_value_4 ~= "" and _value_4) then
		_exp_4.z = s()
	end
	local _index = s()
	if m[_index] == nil then
		m[_index] = 1
	end
	local _index_1 = str
	if m[_index_1] == nil then
		local _original = i
		i += 1
		m[_index_1] = _original
	end
	str ..= "a"
	local _index_2 = str
	local _value_5 = m[_index_2]
	if not (_value_5 ~= 0 and _value_5 == _value_5 and _value_5) then
		local _original = i
		i += 1
		m[_index_2] = _original
	end
	local _value_6 = m.a
	if _value_6 ~= 0 and _value_6 == _value_6 and _value_6 then
		m.a = 2
	end
	if mb == nil then
		mb = 1
	end
	local a = mb
	if not (mb ~= 0 and mb == mb and mb) then
		local _original = i
		i += 1
		mb = _original
	end
	local c = mb
	local _value_7 = o.o
	if _value_7 ~= 0 and _value_7 == _value_7 and _value_7 then
		_value_7 = 3
		o.o = _value_7
	end
	local _condition = _value_7
	if _condition == nil then
		_condition = 4
	end
	local d = _condition
	local _exp_5 = objOf()
	local _value_8 = _exp_5.o
	if _value_8 == nil then
		local _original = i
		i += 1
		_value_8 = _original
		_exp_5.o = _value_8
	end
	local e = _value_8
	local _exp_6 = i
	local _index_3 = str
	local _value_9 = m[_index_3]
	if _value_9 == nil then
		_value_9 = i
		m[_index_3] = _value_9
	end
	local f = { _exp_6, _value_9, i }
	if not flag then
		flag = b()
	end
	local _condition_1 = flag
	if _condition_1 then
		_condition_1 = b()
	end
	local g = _condition_1
	if flag then
		flag = b()
	end
	if flag then
		print(1)
	end
	while true do
		if not (mb ~= 0 and mb == mb and mb) then
			mb = n()
		end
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
	local _original_11 = i
	i += 1
	local _exp_5 = arr[_original_11 + 1]
	i += 1
	return { a, c, d, e, f, g, h, k, _exp_5, arr[i + 1] }
end
local function wrapped()
	i += 1
	o.x += 1
	o.x = bit32.bor(o.x, 1)
	local _exp = objOf()
	_exp.x = bit32.bor(_exp.x, 1)
	objOf().x += 1
	objOf().o += 1
	local _exp_1 = objOf()
	_exp_1.o = bit32.bor(_exp_1.o, 1)
	local _exp_2 = objOf().list
	local _original = i
	i += 1
	_exp_2[_original + 1] += 1
	local _exp_3 = objOf().list
	local _original_1 = i
	i += 1
	_exp_3[_original_1 + 1] = 1
	(objOf()).x = 1
	o.o += 1
	m.a += 1
	local _index = str
	m[_index] += 1
	str ..= "x"
	local _index_1 = str
	m[_index_1] = bit32.bor(m[_index_1], 1)
	local _index_2 = str
	if m[_index_2] == nil then
		m[_index_2] = 1
	end
	local _exp_4 = objOf()
	if _exp_4.o == nil then
		_exp_4.o = 1
	end
	local _exp_5 = objOf()
	local _original_2 = _exp_5.x
	_exp_5.x += 1
	local a = _original_2
	local _exp_6 = objOf()
	local _result = _exp_6.x + 1
	_exp_6.x = _result
	local c = { _result }
	return { a, c }
end
return {
	compound = compound,
	values = values,
	logical = logical,
	steps = steps,
	wrapped = wrapped,
}
