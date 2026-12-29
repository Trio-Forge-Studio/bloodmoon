-- Compiled with roblox-ts v3.0.0-dev-d850993
local a = 0
local b = 0
local c = ""
local d = ""
local u
local function binds()
	local _key
	local _value
	_key, _value = next(m, _key)
	local _done = _key == nil
	local _consumed = {}
	if _key ~= nil then
		_consumed[_key] = true
	end
	local _binding = if _done then nil else { _key, _value }
	local k = _binding[1]
	local v = _binding[2]
	local _value_1
	if not _done then
		local _value_2
		if _key ~= nil and m[_key] == nil then
			_key = nil
		end
		_key, _value_2 = next(m, _key)
		while _key ~= nil and _consumed[_key] do
			_key, _value_2 = next(m, _key)
		end
		_done = _key == nil
		_value_1 = if _done then nil else { _key, _value_2 }
	end
	local _binding_1 = _value_1
	local k2 = _binding_1[1]
	local _key_1
	_key_1 = next(s, _key_1)
	local _done_1 = _key_1 == nil
	local _consumed_1 = {}
	if _key_1 ~= nil then
		_consumed_1[_key_1] = true
	end
	local x = _key_1
	if not _done_1 then
		if _key_1 ~= nil and s[_key_1] == nil then
			_key_1 = nil
		end
		_key_1 = next(s, _key_1)
		while _key_1 ~= nil and _consumed_1[_key_1] do
			_key_1 = next(s, _key_1)
		end
		_done_1 = _key_1 == nil
	end
	if _key_1 ~= nil then
		_consumed_1[_key_1] = true
	end
	local _value_2
	if not _done_1 then
		if _key_1 ~= nil and s[_key_1] == nil then
			_key_1 = nil
		end
		_key_1 = next(s, _key_1)
		while _key_1 ~= nil and _consumed_1[_key_1] do
			_key_1 = next(s, _key_1)
		end
		_done_1 = _key_1 == nil
		_value_2 = _key_1
	end
	local y = _value_2
	if y == nil then
		y = "z"
	end
	local _value_3 = f()
	local _done_2 = _value_3 == nil
	local p = _value_3
	if not _done_2 then
		local _value_4 = f()
		_done_2 = _value_4 == nil
	end
	local _value_4
	if not _done_2 then
		local _value_5 = f()
		_done_2 = _value_5 == nil
		_value_4 = _value_5
	end
	local q = _value_4
	local _binding_2 = gen()
	local _next = _binding_2.next
	local _result = _next()
	local _done_3 = _result.done
	local g = if _done_3 then nil else _result.value
	if not _done_3 then
		local _result_1 = _next()
		_done_3 = _result_1.done
	end
	local _value_5
	if not _done_3 then
		local _result_1 = _next()
		_done_3 = _result_1.done
		_value_5 = if _done_3 then nil else _result_1.value
	end
	local h = _value_5
	local _binding_3 = "hello"
	local _matcher = string.gmatch(_binding_3, utf8.charpattern)
	local ch = _matcher()
	_matcher()
	local ch2 = _matcher()
	return { k, v, k2, x, y, p, q, g, h, ch, ch2 }
end
local function assigns()
	local _binding = m
	local _key
	local _value
	_key, _value = next(_binding, _key)
	local _done = _key == nil
	local _consumed = {}
	if _key ~= nil then
		_consumed[_key] = true
	end
	local _binding_1 = if _done then nil else { _key, _value }
	c = _binding_1[1]
	a = _binding_1[2]
	local _value_1
	if not _done then
		local _value_2
		if _key ~= nil and _binding[_key] == nil then
			_key = nil
		end
		_key, _value_2 = next(_binding, _key)
		while _key ~= nil and _consumed[_key] do
			_key, _value_2 = next(_binding, _key)
		end
		_done = _key == nil
		_value_1 = if _done then nil else { _key, _value_2 }
	end
	local _binding_2 = _value_1
	d = _binding_2[1]
	local _binding_3 = s
	local _key_1
	_key_1 = next(_binding_3, _key_1)
	local _done_1 = _key_1 == nil
	local _consumed_1 = {}
	if _key_1 ~= nil then
		_consumed_1[_key_1] = true
	end
	c = _key_1
	if not _done_1 then
		if _key_1 ~= nil and _binding_3[_key_1] == nil then
			_key_1 = nil
		end
		_key_1 = next(_binding_3, _key_1)
		while _key_1 ~= nil and _consumed_1[_key_1] do
			_key_1 = next(_binding_3, _key_1)
		end
		_done_1 = _key_1 == nil
	end
	if _key_1 ~= nil then
		_consumed_1[_key_1] = true
	end
	local _value_2
	if not _done_1 then
		if _key_1 ~= nil and _binding_3[_key_1] == nil then
			_key_1 = nil
		end
		_key_1 = next(_binding_3, _key_1)
		while _key_1 ~= nil and _consumed_1[_key_1] do
			_key_1 = next(_binding_3, _key_1)
		end
		_done_1 = _key_1 == nil
		_value_2 = _key_1
	end
	d = _value_2
	local _binding_4 = s
	local _key_2
	_key_2 = next(_binding_4, _key_2)
	local _done_2 = _key_2 == nil
	local _binding_5 = _key_2
	if _binding_5 == nil then
		_binding_5 = "q"
	end
	c = _binding_5
	local _binding_6 = f
	local _value_3 = _binding_6()
	local _done_3 = _value_3 == nil
	a = _value_3
	if not _done_3 then
		local _value_4 = _binding_6()
		_done_3 = _value_4 == nil
	end
	local _value_4
	if not _done_3 then
		local _value_5 = _binding_6()
		_done_3 = _value_5 == nil
		_value_4 = _value_5
	end
	b = _value_4
	local _binding_7 = gen()
	local _next = _binding_7.next
	local _result = _next()
	local _done_4 = _result.done
	a = if _done_4 then nil else _result.value
	if not _done_4 then
		local _result_1 = _next()
		_done_4 = _result_1.done
	end
	local _value_5
	if not _done_4 then
		local _result_1 = _next()
		_done_4 = _result_1.done
		_value_5 = if _done_4 then nil else _result_1.value
	end
	b = _value_5
	local _binding_8 = "hello"
	local _matcher = string.gmatch(_binding_8, utf8.charpattern)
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
		local _binding_1 = _binding.y
		if _binding_1 == nil then
			_binding_1 = 3
		end
		b = _binding_1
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
		local _binding_3 = _binding_2.z
		if _binding_3 == nil then
			_binding_3 = 4
		end
		b = _binding_3
		print(a, b, c)
	end
end
return {
	binds = binds,
	assigns = assigns,
	loops = loops,
	nested = nested,
}
