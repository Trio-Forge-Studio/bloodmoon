-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
local function writes()
	local _original = i
	i += 1
	local _original_1 = i
	i += 1
	local _original_2 = i
	i += 1
	arr[_original_2 + 1] = _original
	local _original_3 = i
	i += 1
	arr[_original_3 + 1] = _original_1
	local _binding = i
	local _binding_1 = arr[i + 1]
	arr[i + 1] = _binding
	i = _binding_1
	i, j = j, i
	local _original_4 = i
	i += 1
	local _original_5 = j
	j += 1
	i, j = _original_4, _original_5
	local _binding_2 = k
	local _binding_3 = k
	if _binding_3 == nil then
		_binding_3 = n()
	end
	i = _binding_3
	if _binding_2 == nil then
		_binding_2 = i
	end
	j = _binding_2
	local _binding_4 = k
	if _binding_4 == nil then
		local _original_6 = i
		i += 1
		_binding_4 = _original_6
	end
	i = _binding_4
	local _binding_5 = k
	if _binding_5 == nil then
		i += 1
		_binding_5 = i
	end
	j = _binding_5
	local _exp = n()
	local _exp_1 = i
	local _original_6 = i
	i += 1
	i = _exp
	local _binding_6 = { _exp_1, _original_6 }
	j = _binding_6[1]
	local _original_7 = i
	i += 1
	arr[_original_7 + 1] = _binding_6[2]
	local _binding_7 = n()
	local _binding_8 = list()
	i = _binding_7
	j = _binding_8[1]
	local _binding_9 = n()
	local _binding_10 = get()
	i = _binding_9
	j = _binding_10.a
	local _binding_11, _binding_12 = pair()
	arr[n() + 1], o.a = _binding_11, _binding_12
	local _binding_13, _binding_14 = pair()
	local _original_8 = i
	i += 1
	arr[_original_8 + 1] = _binding_13
	if _binding_14 == nil then
		local _original_9 = i
		i += 1
		_binding_14 = _original_9
	end
	o.a = _binding_14
	get().a = 1
	list()[n() + 1] = 2
	local _binding_15, _binding_16 = pair()
	get().a = _binding_15
	list()[n() + 1] = _binding_16
	local _binding_17 = list()
	get().a = _binding_17[1]
	list()[n() + 1] = _binding_17[2]
	local _binding_18 = { 1 }
	i = _binding_18[1]
	local _binding_19 = { 2 }
	j = _binding_19[1]
	local _binding_20 = { k }
	if _binding_20 == nil then
		_binding_20 = { 4 }
	end
	local _binding_21 = _binding_20[1]
	if _binding_21 == nil then
		_binding_21 = 3
	end
	i = _binding_21
	local _binding_22 = o
	i = _binding_22.a
	local _binding_23 = _binding_22.b
	if _binding_23 == nil then
		local _original_9 = i
		i += 1
		_binding_23 = _original_9
	end
	j = _binding_23
	local _binding_24 = get()
	local _original_9 = i
	i += 1
	arr[_original_9 + 1] = _binding_24.a
	local _original_10 = i
	i += 1
	local _binding_25 = _binding_24.b
	if _binding_25 == nil then
		local _original_11 = i
		i += 1
		_binding_25 = _original_11
	end
	arr[_original_10 + 1] = _binding_25
	local _binding_26 = o
	local _key = s()
	i = _binding_26[_key]
	local _key_1 = str
	j = _binding_26[_key_1]
	local _binding_27 = get()
	i = _binding_27.a
	local _binding_28 = _binding_27.c
	j = _binding_28[1]
	arr[i + 1] = _binding_28[2]
	local _binding_29 = _binding_27.d
	local _binding_30 = _binding_29.e
	if _binding_30 == nil then
		_binding_30 = n()
	end
	k = _binding_30
	i = ({
		a = i + 1,
	}).a
	local _binding_31 = {
		a = j,
		b = i,
	}
	i = _binding_31.a
	j = _binding_31.b
	local _binding_32 = { n() }
	j = _binding_32[1]
	local _binding_33 = _binding_32
	i = _binding_33[1]
	local _binding_34 = list()
	j = _binding_34[1]
	local _binding_35 = _binding_34
	i = _binding_35[1]
	local _binding_36 = list()
	i = _binding_36[1]
	j = _binding_36[2]
	local _original_11 = i
	i += 1
	local _condition = n() > 1
	if _condition then
		local _binding_37 = { j, i }
		i = _binding_37[1]
		j = _binding_37[2]
		_condition = _binding_37
	end
	if n() > 1 then
		local _binding_37 = { j, i }
		i = _binding_37[1]
		j = _binding_37[2]
	else
		local _binding_37 = o
		i = _binding_37.a
	end
	local _exp_2 = i
	local _binding_37 = { j, i }
	i = _binding_37[1]
	j = _binding_37[2]
	local x = { _exp_2, _binding_37, i }
	local _exp_3 = i
	local _binding_38 = o
	i = _binding_38.a
	local y = { _exp_3, _binding_38, i }
	local _binding_39 = { j, i }
	i = _binding_39[1]
	j = _binding_39[2]
	local z = _binding_39[1] + i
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
	local _key = str
	local v = o[_key]
	local _original = i
	i += 1
	local _key_1 = `{_original}x`
	local w = o[_key_1]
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
		local _binding_1 = _binding.y
		if _binding_1 == nil then
			local _original = i
			i += 1
			_binding_1 = _original
		end
		j = _binding_1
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
		local _binding_2 = _binding_1.w
		if _binding_2 == nil then
			local _original = i
			i += 1
			_binding_2 = _original
		end
		j = _binding_2
		print(str, i, j)
	end
	for _, _v in list() do
		local _original = i
		i += 1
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
				local _original = x
				x += 1
				local _original_1 = y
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
local _binding_1 = { n(), get() }
exports.m5 = _binding_1[1]
local _binding_2 = _binding_1[2]
exports.m6 = _binding_2.a
local _binding_3 = exports.m6
exports.m5 = _binding_3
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
