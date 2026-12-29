-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Macros of lists, maps and sets reached through interfaces built on them.
local function f(n, d, b, m, u, w, p)
	table.insert(n, "a")
	local _exp = #n
	local _exp_1 = n[1]
	local _arg0 = function(x)
		return string.upper(x)
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#n)
	for _k, _v in n do
		_newValue[_k] = _arg0(_v, _k - 1, n)
	end
	-- ▲ ReadonlyArray.map ▲
	print(_exp, _exp_1, _newValue, n.tag)
	table.insert(d, "b")
	print(#d, table.find(d, "b") ~= nil, table.concat(d, ","))
	for _, x in n do
		print(x)
	end
	for _, x in d do
		print(x)
	end
	local _exp_2 = #b
	local _exp_3 = b[2]
	local _exp_4 = b.first
	local _arg0_1 = function(x, y)
		return x + y
	end
	-- ▼ ReadonlyArray.reduce ▼
	local _result = 0
	for _i = 1, #b do
		_result = _arg0_1(_result, b[_i], _i - 1, b)
	end
	-- ▲ ReadonlyArray.reduce ▲
	print(_exp_2, _exp_3, _exp_4, _result)
	m.a = 1
	local _exp_5 = m.a
	-- ▼ ReadonlyMap.size ▼
	local _size = 0
	for _ in m do
		_size += 1
	end
	-- ▲ ReadonlyMap.size ▲
	print(_exp_5, _size, m.label)
	local _exp_6 = u[1] ~= nil
	-- ▼ ReadonlySet.size ▼
	local _size_1 = 0
	for _ in u do
		_size_1 += 1
	end
	-- ▲ ReadonlySet.size ▲
	print(_exp_6, _size_1)
	for x in u do
		print(x)
	end
	w[p] = 1
	print((w[p]), w[p] ~= nil)
	local _array = {}
	local _length = #_array
	local _nLength = #n
	table.move(n, 1, _nLength, _length + 1, _array)
	_length += _nLength
	table.move(d, 1, #d, _length + 1, _array)
	return _array
end
local function g(t, u, v)
	table.insert(t, "a")
	u.x = #t
	u.y = nil
	print(#v, v[1], t[1])
	for _, x in t do
		print(x)
	end
	for k, x in u do
		print(k, x)
	end
	local a = t[1]
	local b = t[2]
	print(a, b)
	local _arg0 = function(x, k)
		return print(x, k)
	end
	for _k, _v in u do
		_arg0(_v, _k, u)
	end
	local _arg0_1 = function(x, i)
		return print(x, i)
	end
	for _k, _v in t do
		_arg0_1(_v, _k - 1, t)
	end
end
local function h(x, y, z)
	table.insert(x, 1)
	local _exp = #x
	local _exp_1 = y.a
	local _exp_2 = string.upper(z)
	-- ▼ ReadonlyMap.size ▼
	local _size = 0
	for _ in y do
		_size += 1
	end
	-- ▲ ReadonlyMap.size ▲
	print(_exp, _exp_1, #z, _exp_2, _size)
	for c in string.gmatch(z, utf8.charpattern) do
		print(c)
	end
	for _, c in x do
		print(c)
	end
	for k in y do
		print(k)
	end
	local size = z.size
	local sub = z.sub
	print(size, sub)
end
return {
	f = f,
	g = g,
	h = h,
}
