-- Compiled with roblox-ts v3.0.0
local exports = {}
local function macros(arr, s, m)
	local _m = m
	local _spread0, _spread1 = unpack(tup)
	_m[_spread0] = _spread1
	local _m_1 = m
	local _spread0_1, _spread1_1 = unpack(tup)
	_m_1[_spread0_1] = _spread1_1
	local _arr = arr
	local _spread0_2, _spread1_2 = unpack(({ 0, 1 }))
	table.insert(_arr, _spread0_2 + 1, _spread1_2)
	local _spread0_3, _spread1_3 = unpack(({ 1, "string" }))
	local _ = typeof(_spread0_3) == _spread1_3
	local _m_2 = m
	local _spread0_4, _spread1_4 = unpack(tup)
	_m_2[_spread0_4] = _spread1_4
	local _spread0_5, _spread1_5 = unpack(({ 1, 2 }))
	return { _m_2, string.sub("abc", _spread0_5, _spread1_5) }
end
local function order()
	local _exp = i
	local _exp_1 = (select(2, pair()))
	local _original = i
	i += 1
	local _exp_2 = { pair() }
	local _original_1 = i
	i += 1
	local a = { _exp, _exp_1, _original, _exp_2[_original_1 + 1] }
	local _exp_3 = { pair() }
	i += 1
	local b = _exp_3[i + 1]
	local c = (select(2, obj:m())) .. (select(2, obj:m()))
	local d = { (pair()), { pair() } }
	local _e = obj.g
	if _e ~= nil then
		_e = _e()
	end
	local e = _e
	local _f = obj.g
	if _f ~= nil then
		_f = (select(2, _f()))
	end
	local f = _f
	local g = (pair())[1]
	local h = (pair())[2]
	local k = pair()
	local l = { pair() }
	local m = (pair())[2]
	local _binding = (pair())
	local n = _binding[1]
	local _binding_1 = pair()
	local o = _binding_1[1]
	local _binding_2 = { pair() }
	local p = _binding_2[1]
	local q = if (pair()) == 1 then { pair() } else { 1 }
	local r = { pair() } or i
	local _binding_3 = {
		size = { pair() },
	}
	local size = _binding_3.size
	local _exp_4 = (pair())
	local _original_2 = i
	i += 1
	local t = `{_exp_4}{_original_2}`
	return { a, b, c, d, e, f, g, h, k, l, m, n, o, p, q, r, size, t }
end
local function hoisted()
	local x
	local get = function()
		return x + 1
	end
	local _binding = { pair() }
	x = _binding[1]
	local y = _binding[2]
	return { get, y }
end
local function casesOf(v)
	repeat
		local _fallthrough = false
		local x
		if v == 1 then
			local _binding = { pair() }
			x = _binding[1]
			_fallthrough = true
		end
		if _fallthrough or v == 2 then
			print(x)
		end
	until true
end
exports.ex = 1
local ey, ez = pair()
exports.ex = nums()
exports.ex, exports.ey = pair()
local function spreads()
	print(unpack({ nums() }))
	local _array = {}
	local _length = #_array
	local _array_1 = { nums() }
	local _Length = #_array_1
	table.move(_array_1, 1, _Length, _length + 1, _array)
	_length += _Length
	local _array_2 = { pair() }
	table.move(_array_2, 1, #_array_2, _length + 1, _array)
	print(1, unpack(_array))
	local _array_3 = {}
	local _length_1 = #_array_3
	local _iterFunc = its[1]
	while true do
		local _results = { _iterFunc() }
		if #_results == 0 then
			break
		end
		_length_1 += 1
		_array_3[_length_1] = _results
	end
	local _array_4 = { nums() }
	local _Length_1 = #_array_4
	table.move(_array_4, 1, _Length_1, _length_1 + 1, _array_3)
	_length_1 += _Length_1
	_array_3[_length_1 + 1] = 1
	local _iterFunc_1 = its[2]
	_length_1 += 1
	while true do
		local _results = { _iterFunc_1() }
		if #_results == 0 then
			break
		end
		_length_1 += 1
		_array_3[_length_1] = _results
	end
	local j = _array_3
	local _array_5 = {}
	local _length_2 = 0
	local _iterFunc_2 = its[1]
	while true do
		local _results = { _iterFunc_2() }
		if #_results == 0 then
			break
		end
		_length_2 += 1
		_array_5[_length_2] = _results
	end
	print(unpack(_array_5))
	return j
end
local function ret1()
	return pair()
end
local function ret2()
	return pair()
end
local function ret3()
	return pair()
end
local function ret4()
	local t = { pair() }
	return unpack(t)
end
local function ret5()
	local _array = {}
	local _length = #_array
	local _array_1 = { pair() }
	table.move(_array_1, 1, #_array_1, _length + 1, _array)
	return unpack(_array)
end
local function ret6(q)
	return q
end
local function ret7()
	return if i > 1 then nums() else nil
end
local function ret8()
	return 
end
local function ret9()
	local _exp = { pair() }
	local _exp_1 = (select(2, pair()))
	local _original = i
	i += 1
	return _exp, _exp_1, _original, { pair() }
end
local function ret10()
	return unpack({ pair() })
end
local ret11 = function()
	return pair()
end
local ret12 = function()
	return ret4()
end
local function gen(t, f)
	local q = { f() }
	local w = (select(2, f()))
	print({ f() })
	return unpack(t)
end
local function cb(f)
	return f
end
cb(function()
	return 1
end)
do
	local a, b = pair()
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			a += 1
		else
			_shouldIncrement = true
		end
		if not (a < 10) then
			break
		end
		print(a, b)
	end
end
do
	local k = (pair())
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			k += (pair())
		else
			_shouldIncrement = true
		end
		if not (k < 10) then
			break
		end
		print(k)
	end
end
while true do
	local _value = (pair())
	if not (_value ~= 0 and _value == _value and _value) then
		break
	end
	break
end
if { pair() } then
	print(1)
end
local _value = (select(2, pair()))
if _value ~= "" and _value then
	print(1)
end
local _exp = not { pair() }
local _arg0 = (pair())
print(_exp, type(_arg0) == "number", { pair() } == nil)
exports.macros = macros
exports.order = order
exports.hoisted = hoisted
exports.casesOf = casesOf
exports.spreads = spreads
exports.ret1 = ret1
exports.ret2 = ret2
exports.ret3 = ret3
exports.ret4 = ret4
exports.ret5 = ret5
exports.ret6 = ret6
exports.ret7 = ret7
exports.ret8 = ret8
exports.ret9 = ret9
exports.ret10 = ret10
exports.gen = gen
exports.cb = cb
exports.ret11 = ret11
exports.ret12 = ret12
return exports
