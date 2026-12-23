-- Compiled with roblox-ts v3.0.0
local a = 0
local b = 0
local c = ""
local d = ""
local u
local function binds()
	local _binding = m
	local _k, _v = next(_binding)
	local _binding_1 = { _k, _v }
	local k = _binding_1[1]
	local v = _binding_1[2]
	local _k_1, _v_1 = next(_binding, _k)
	local _binding_2 = { _k_1, _v_1 }
	local k2 = _binding_2[1]
	local _binding_3 = s
	local _value = next(_binding_3)
	local x = _value
	next(_binding_3, _value)
	local _value_1 = next(_binding_3, _value)
	local y = _value_1
	if y == nil then
		y = "z"
	end
	local _binding_4 = f
	local p = _binding_4()
	_binding_4()
	local q = _binding_4()
	local _binding_5 = gen()
	local g = _binding_5.next().value
	_binding_5.next()
	local h = _binding_5.next().value
	local _binding_6 = "hello"
	local _matcher = string.gmatch(_binding_6, utf8.charpattern)
	local ch = _matcher()
	_matcher()
	local ch2 = _matcher()
	return { k, v, k2, x, y, p, q, g, h, ch, ch2 }
end
local function assigns()
	local _binding = m
	local _k, _v = next(_binding)
	local _binding_1 = { _k, _v }
	c = _binding_1[1]
	a = _binding_1[2]
	local _k_1, _v_1 = next(_binding, _k)
	local _binding_2 = { _k_1, _v_1 }
	d = _binding_2[1]
	local _binding_3 = s
	local _value = next(_binding_3)
	c = _value
	next(_binding_3, _value)
	local _value_1 = next(_binding_3, _value)
	d = _value_1
	local _binding_4 = s
	local _value_2 = next(_binding_4)
	c = _value_2
	if c == nil then
		c = "q"
	end
	local _binding_5 = f
	a = _binding_5()
	_binding_5()
	b = _binding_5()
	local _binding_6 = gen()
	a = _binding_6.next().value
	_binding_6.next()
	b = _binding_6.next().value
	local _binding_7 = "hello"
	local _matcher = string.gmatch(_binding_7, utf8.charpattern)
	c = _matcher()
	_matcher()
	d = _matcher()
end
local function loops(o, list, objs)
	for _, _binding in list do
		a = _binding[1]
		c = _binding[2]
		print(a, c)
	end
	for _, _binding in list do
		o.x = _binding[1]
		c = _binding[2]
		print(a, c)
	end
	for _, _binding in objs do
		a = _binding.x
		b = _binding.y
		if b == nil then
			b = 3
		end
		print(a, b)
	end
	for _binding, _binding_1 in m do
		c = _binding
		a = _binding_1
		print(a, c)
	end
	for _binding, _binding_1 in m do
		c = _binding
		o.x = _binding_1
		print(a, c)
	end
	for _, _binding in m do
		a = _binding
		print(a)
	end
	for _v in f do
		o.x = _v
		print(o.x)
	end
	for _v in f do
		a = _v
		print(a)
	end
	for _v in s do
		c = _v
		print(c)
	end
	for _v in string.gmatch("abc", utf8.charpattern) do
		c = _v
		print(c)
	end
	for _result in gen().next do
		if _result.done then
			break
		end
		a = _result.value
		print(a)
	end
	for k, v in m do
		print(k, v)
	end
	for k, v in m do
		if k == nil then
			k = "a"
		end
		print(k, v)
	end
end
local function nested(mm)
	for k, _binding in mm do
		local n = _binding[1]
		local _binding_1 = _binding[2]
		local z = _binding_1.z
		print(k, n, z)
	end
	for _binding, _binding_1 in mm do
		c = _binding
		a = _binding_1[1]
		local _binding_2 = _binding_1[2]
		b = _binding_2.z
		print(a, b, c)
	end
	for _binding, _binding_1 in mm do
		c = _binding
		if _binding_1 == nil then
			_binding_1 = { 1, {
				z = 3,
			} }
		end
		a = _binding_1[1]
		local _binding_2 = _binding_1[2]
		b = _binding_2.z
		if b == nil then
			b = 4
		end
		print(a, b, c)
	end
end
return {
	binds = binds,
	assigns = assigns,
	loops = loops,
	nested = nested,
}
