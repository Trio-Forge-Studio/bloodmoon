-- Compiled with roblox-ts v3.0.0
local exports = {}
local function writes()
	local _original = i
	i += 1
	local _original_1 = i
	i += 1
	local _original_2 = i
	i += 1
	local _index = _original_2 + 1
	local _original_3 = i
	i += 1
	local _index_1 = _original_3 + 1
	arr[_index], arr[_index_1] = _original, _original_1
	local _index_2 = i + 1
	arr[_index_2], i = i, arr[i + 1]
	i, j = j, i
	local _original_4 = i
	i += 1
	local _original_5 = j
	j += 1
	i, j = _original_4, _original_5
	i, j = k, k
	if i == nil then
		i = n()
	end
	if j == nil then
		j = i
	end
	i, j = k, k
	if i == nil then
		local _original_6 = i
		i += 1
		i = _original_6
	end
	if j == nil then
		i += 1
		j = i
	end
	local _exp = n()
	local _exp_1 = i
	local _original_6 = i
	i += 1
	local _binding
	i, _binding = _exp, { _exp_1, _original_6 }
	j = _binding[1]
	local _original_7 = i
	i += 1
	arr[_original_7 + 1] = _binding[2]
	local _binding_1
	i, _binding_1 = n(), list()
	j = _binding_1[1]
	local _binding_2
	i, _binding_2 = n(), get()
	j = _binding_2.a
	local _index_3 = n() + 1
	arr[_index_3], o.a = pair()
	local _original_8 = i
	i += 1
	local _index_4 = _original_8 + 1
	arr[_index_4], o.a = pair()
	if o.a == nil then
		local _original_9 = i
		i += 1
		o.a = _original_9
	end
	local _exp_2 = get()
	local _exp_3 = list()
	local _index_5 = n() + 1
	_exp_2.a, _exp_3[_index_5] = 1, 2
	local _exp_4 = get()
	local _exp_5 = list()
	local _index_6 = n() + 1
	_exp_4.a, _exp_5[_index_6] = pair()
	local _binding_3 = list()
	get().a = _binding_3[1]
	list()[n() + 1] = _binding_3[2]
	local _binding_4, _binding_5
	_binding_4, _binding_5 = { 1 }, { 2 }
	i = _binding_4[1]
	j = _binding_5[1]
	local _binding_6
	_binding_6 = { k }
	if _binding_6 == nil then
		_binding_6 = { 4 }
	end
	i = _binding_6[1]
	if i == nil then
		i = 3
	end
	local _binding_7 = o
	i = _binding_7.a
	j = _binding_7.b
	if j == nil then
		local _original_9 = i
		i += 1
		j = _original_9
	end
	local _binding_8 = get()
	local _original_9 = i
	i += 1
	arr[_original_9 + 1] = _binding_8.a
	local _original_10 = i
	i += 1
	local _index_7 = _original_10 + 1
	arr[_index_7] = _binding_8.b
	if arr[_index_7] == nil then
		local _original_11 = i
		i += 1
		arr[_index_7] = _original_11
	end
	local _binding_9 = o
	i = _binding_9[s()]
	j = _binding_9[str]
	local _binding_10 = get()
	i = _binding_10.a
	local _binding_11 = _binding_10.c
	j = _binding_11[1]
	arr[i + 1] = _binding_11[2]
	local _binding_12 = _binding_10.d
	k = _binding_12.e
	if k == nil then
		k = n()
	end
	local _binding_13 = {
		a = i + 1,
	}
	i = _binding_13.a
	local _binding_14 = {
		a = j,
		b = i,
	}
	i = _binding_14.a
	j = _binding_14.b
	local _binding_15 = { n() }
	j = _binding_15[1]
	local _binding_16 = _binding_15
	i = _binding_16[1]
	local _binding_17 = list()
	j = _binding_17[1]
	local _binding_18 = _binding_17
	i = _binding_18[1]
	local _binding_19 = list()
	i = _binding_19[1]
	j = _binding_19[2]
	local _original_11 = i
	i += 1
	local _condition = n() > 1
	if _condition then
		local _binding_20 = { j, i }
		i = _binding_20[1]
		j = _binding_20[2]
		_condition = _binding_20
	end
	if n() > 1 then
		local _binding_20 = { j, i }
		i = _binding_20[1]
		j = _binding_20[2]
	else
		local _binding_20 = o
		i = _binding_20.a
	end
	local _exp_6 = i
	local _binding_20 = { j, i }
	i = _binding_20[1]
	j = _binding_20[2]
	local x = { _exp_6, _binding_20, i }
	local _exp_7 = i
	local _binding_21 = o
	i = _binding_21.a
	local y = { _exp_7, _binding_21, i }
	local _binding_22 = { j, i }
	i = _binding_22[1]
	j = _binding_22[2]
	local z = _binding_22[1] + i
	return { x, y, z }
end
local function binds()
	local _binding = get()
	local a = _binding.a
	local b = _binding.b
	if b == nil then
		b = a
	end
	local _binding_1 = _binding.c
	local c0 = _binding_1[1]
	local c1 = _binding_1[2]
	if c1 == nil then
		c1 = c0
	end
	local _binding_2 = _binding.d
	local e = _binding_2.e
	if e == nil then
		e = n()
	end
	local _binding_3 = get()
	local a2 = _binding_3.a
	if a2 == nil then
		local _original = i
		i += 1
		a2 = _original
	end
	local b2 = _binding_3.b
	if b2 == nil then
		local _original = i
		i += 1
		b2 = _original
	end
	local _binding_4 = list()
	local p = _binding_4[1]
	if p == nil then
		local _original = i
		i += 1
		p = _original
	end
	local q = _binding_4[2]
	if q == nil then
		q = p
	end
	local r, t = k, k
	if r == nil then
		local _original = i
		i += 1
		r = _original
	end
	if t == nil then
		t = r
	end
	local _binding_5 = o
	local v = _binding_5[str]
	local _original = i
	i += 1
	local w = _binding_5[`{_original}x`]
	return { a, b, c0, c1, e, a2, b2, p, q, r, t, v, w }
end
local function heads()
	for _, _binding in pts do
		local x = _binding.x
		local y = _binding.y
		if y == nil then
			y = x
		end
		local _binding_1 = _binding.t
		local t0 = _binding_1[1]
		local t1 = _binding_1[2]
		if t1 == nil then
			t1 = t0
		end
		print(x, y, t0, t1)
	end
	for _, _binding in pts do
		i = _binding.x
		j = _binding.y
		if j == nil then
			local _original = i
			i += 1
			j = _original
		end
		print(i, j)
	end
	for _, _binding in pts do
		local _original = i
		i += 1
		arr[_original + 1] = _binding.x
		local _binding_1 = _binding.t
		o.a = _binding_1[1]
		print(i)
	end
	for key, _binding in mp do
		local v = _binding.v
		local w = _binding.w
		if w == nil then
			w = v
		end
		print(key, v, w)
	end
	for _binding, _binding_1 in mp do
		str = _binding
		i = _binding_1.v
		j = _binding_1.w
		if j == nil then
			local _original = i
			i += 1
			j = _original
		end
		print(str, i, j)
	end
	local _original = i
	i += 1
	for _, _v in list() do
		arr[_original + 1] = _v
		print(i)
	end
	for _, _binding in { get(), get() } do
		o.a = _binding.a
		print(o.a)
	end
	do
		local a, b = 0, 1
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				a, b = b, a + b
			else
				_shouldIncrement = true
			end
			if not (a < b) then
				break
			end
			print(a, b)
		end
	end
	do
		local _binding = {
			x = 0,
			y = 9,
		}
		local x = _binding.x
		local y = _binding.y
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				local _original_1 = x
				x += 1
				local _original_2 = y
				y -= 1
			else
				_shouldIncrement = true
			end
			if not (x < y) then
				break
			end
			print(x, y)
		end
	end
	do
		local _a, _b = pair()
		local _shouldIncrement = false
		while true do
			local a = _a
			local b = _b
			if _shouldIncrement then
				a += 1
			else
				_shouldIncrement = true
			end
			if not (a < 3) then
				break
			end
			local f = function()
				return a + b
			end
			f()
			_a = a
			_b = b
		end
	end
	do
		local _a = 0
		local _shouldIncrement = false
		while true do
			local a = _a
			if _shouldIncrement then
				a += 1
			else
				_shouldIncrement = true
			end
			if not (a < 3) then
				break
			end
			a += 1
			print(function()
				return a
			end)
			_a = a
		end
	end
end
local function params(_param, _param_1, _param_2, _param_3)
	local a = _param.a
	local b = _param.b
	if b == nil then
		local _original = i
		i += 1
		b = _original
	end
	local x = _param_1[1]
	local y = _param_1[2]
	if y == nil then
		y = x
	end
	if _param_2 == nil then
		_param_2 = get()
	end
	local _binding = _param_2.c
	local z = _binding[1]
	if _param_3 == nil then
		local _original = i
		i += 1
		_param_3 = { _original }
	end
	local q = _param_3[1]
	return { a, b, x, y, z, q }
end
local lam = function(_param, _param_1)
	local a = _param[1]
	local b = _param[2]
	if _param_1 == nil then
		_param_1 = {
			c = a,
		}
	end
	local c = _param_1.c
	return a + b + c
end
local m1, m2 = n(), n()
local _binding = get()
local m3 = _binding.a
local m4 = _binding.b
if m4 == nil then
	m4 = m3
end
local m5, _binding_1 = n(), get()
exports.m6 = _binding_1.a
exports.m5 = exports.m6
exports.writes = writes
exports.binds = binds
exports.heads = heads
exports.params = params
exports.lam = lam
exports.m1 = m1
exports.m2 = m2
exports.m3 = m3
exports.m4 = m4
return exports
