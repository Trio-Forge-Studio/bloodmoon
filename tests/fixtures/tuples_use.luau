-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local function make(q)
	if q then
		return 1, "a"
	end
	return pair()
end
local function made()
	local _original = i
	i += 1
	return _original, i, "x", unpack({ i, i })
end
local arrow = function()
	return 1, 2
end
local arrow2 = function()
	return pair()
end
local function pass(t)
	return unpack(t)
end
local function lit()
	return 1, "a"
end
local function cond(q)
	return unpack(if q then { pair() } else { make(q) })
end
local function use()
	pair()
	pair()
	local _ = nil
	local whole = { pair() }
	local a, b = pair()
	local _1, c = pair()
	local _binding = { pair() }
	local d = _binding[1]
	local e = (pair())
	local f = (select(2, pair()))
	local g = ({ pair() })[i + 1]
	local _exp = { pair() }
	local _original = i
	i += 1
	local h = _exp[_original + 1]
	local k, _binding_1 = pair()
	if k == nil then
		k = 3
	end
	local l = _binding_1[1]
	local x
	local y
	x, y = pair()
	obj.n, y = pair()
	x = obj:m()
	many(pair())
	many(1, pair())
	two(unpack({ pair() }))
	many({ pair() })
	local _array = {}
	local _length = #_array
	local _array_1 = { pair() }
	table.move(_array_1, 1, #_array_1, _length + 1, _array)
	local s = _array
	local _array_2 = { 0 }
	local _length_1 = #_array_2
	local _array_3 = { pair() }
	local _Length = #_array_3
	table.move(_array_3, 1, _Length, _length_1 + 1, _array_2)
	_length_1 += _Length
	_array_2[_length_1 + 1] = 1
	local s2 = _array_2
	local m1 = { obj:m() }
	local m2 = (select(2, obj.f()))
	local m3 = { obj.m(obj) }
	local o = {
		a = { pair() },
		b = (select(2, pair())),
	}
	local _mm = maybe
	if _mm ~= nil then
		_mm = { _mm:m() }
	end
	local mm = _mm
	local _mn = maybe
	if _mn ~= nil then
		_mn = (select(2, _mn:m()))
	end
	local mn = _mn
	local n1 = #{ pair() }
	local idt = { pair() }
	for _2, v in { pair() } do
		print(v)
	end
	do
		pair()
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				pair()
			else
				_shouldIncrement = true
			end
			if not (#{ pair() } > 1) then
				break
			end
			print(1)
		end
	end
	return { a, b, c, d, e, f, g, h, k, l, x, y, whole, s, s2, m1, m2, m3, o, mm, mn, n1, idt }
end
local function strs(s)
	local r, n = string.gsub(s, "a", "b")
	local first = string.match(s, "%d+")
	for w in string.gmatch(s, "%a+") do
		print(w)
	end
	local _iterFunc = string.gmatch(s, "%a+")
	while true do
		local w = { _iterFunc() }
		if w[1] == nil then
			break
		end
		print(w)
	end
	local z
	for _binding in string.gmatch(s, "%a+") do
		z = _binding
		print(z)
	end
	local zz
	local _iterFunc_1 = string.gmatch(s, "%a+")
	while true do
		local _v = { _iterFunc_1() }
		if _v[1] == nil then
			break
		end
		zz = _v
		print(zz)
	end
	local _array = {}
	local _length = #_array
	local _iterFunc_2 = string.gmatch(s, "x")
	while true do
		local _results = { _iterFunc_2() }
		if _results[1] == nil then
			break
		end
		_length += 1
		_array[_length] = _results
	end
	local all = _array
	local _array_1 = { 1, 2 }
	local _length_1 = #_array_1
	local _iterFunc_3 = string.gmatch(s, "x")
	while true do
		local _results = { _iterFunc_3() }
		if _results[1] == nil then
			break
		end
		_length_1 += 1
		_array_1[_length_1] = _results
	end
	_array_1[_length_1 + 1] = 3
	local all2 = _array_1
	local _binding = string.gmatch(s, "y")
	local _value = { _binding() }
	local _done = _value[1] == nil
	local _binding_1 = if _done then nil else _value
	local p1 = _binding_1[1]
	if not _done then
		local _value_1 = _binding()
		_done = _value_1 == nil
	end
	local _value_1
	if not _done then
		local _value_2 = { _binding() }
		_done = _value_2[1] == nil
		_value_1 = if _done then nil else _value_2
	end
	local _binding_2 = _value_1
	local p2 = _binding_2[1]
	local bs = { string.byte(s, 1, 2) }
	local cnt = select("#", 1, 2)
	local sel = select(2, 1, 2)
	return { r, n, first, all, all2, p1, p2, bs, cnt, sel, (string.gsub(s, "x", "y")) }
end
local function iters(it)
	for _element, _element_1 in it do
		local v = { _element, _element_1 }
		print(v)
	end
	for v, w in it do
		print(v, w)
	end
	local q
	local _it = it
	while true do
		local _v = { _it() }
		if _v[1] == nil then
			break
		end
		q = _v
		print(q)
	end
end
local function tries()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(pair())
	end, function()
		return TS.TRY_RETURN, table.pack(1, "b")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function tryv(t)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(unpack(t))
	end, function() end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	return unpack(t)
end
local function pc()
	local ok, err = pcall(function()
		return i + 1
	end)
	local ok2, v2 = pcall(function(a, b)
		return b
	end, 1, "a")
	if ok2 then
		print(v2)
	end
	return { ok, err, (pcall(function()
		return 1
	end)) }
end
return {
	make = make,
	made = made,
	pass = pass,
	lit = lit,
	cond = cond,
	use = use,
	strs = strs,
	iters = iters,
	tries = tries,
	tryv = tryv,
	pc = pc,
	arrow = arrow,
	arrow2 = arrow2,
}
