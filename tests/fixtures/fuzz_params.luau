-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Defaults that read other parameters, and chains that go on after a "!".
local y = 1
local nested = function(x)
	if x == nil then
		x = function(y)
			if y == nil then
				y = x
			end
			return 1
		end
	end
	return x
end
local function later(x, y, z)
	if y == nil then
		y = x
	end
	if z == nil then
		z = y + 1
	end
	return z
end
local function parts(_param)
	local a = _param.a
	local b = _param.b
	if b == nil then
		b = a
	end
	return b
end
local function made(x, y)
	if x == nil then
		x = function()
			return y
		end
	end
	if y == nil then
		y = 1
	end
	return x() + y
end
local function typed(x, y)
	if y == nil then
		y = 1
	end
	return x + y
end
local function outer(x)
	if x == nil then
		x = y
	end
	return x
end
local _result = a
if _result ~= nil then
	_result = _result.o
end
local _xs = _result
if _xs ~= nil then
	_xs = _xs.xs
end
local xs = _xs
local _result_1 = a
if _result_1 ~= nil then
	_result_1 = _result_1.o
end
local _result_2 = _result_1
if _result_2 ~= nil then
	_result_2 = #_result_2.xs
end
local _result_3 = a
if _result_3 ~= nil then
	_result_3 = _result_3.o
end
local _result_4 = _result_3
if _result_4 ~= nil then
	_result_4 = _result_4.xs[1]
end
local _result_5 = a
if _result_5 ~= nil then
	_result_5 = _result_5.o.xs[1]
end
print(xs, _result_2, _result_4, _result_5)
local _result_6 = a
if _result_6 ~= nil then
	_result_6 = _result_6.o
end
local _result_7 = _result_6
if _result_7 ~= nil then
	_result_7 = table.remove(_result_7.xs, 1)
end
local _result_8 = a
if _result_8 ~= nil then
	_result_8 = table.remove(_result_8.o.xs, 1)
end
local _result_9 = a
if _result_9 ~= nil then
	_result_9 = _result_9.m().b
end
local _result_10 = _result_9
if _result_10 ~= nil then
	_result_10 = _result_10.c
end
local _result_11 = a
if _result_11 ~= nil then
	_result_11 = _result_11.m()
	if _result_11 ~= nil then
		_result_11 = _result_11.b.c
	end
end
local _result_12 = a
if _result_12 ~= nil then
	_result_12 = _result_12.m
	if _result_12 ~= nil then
		_result_12 = _result_12().b
	end
end
print(_result_10, _result_11, _result_12)
-- A default that calls something with a name of its own pattern.
local _binding = pair()
local i = _binding.n
local z = _binding.z
if z == nil then
	z = twice(i * 2)
end
local head
local _binding_1 = list()
local head = _binding_1[1]
local rest = _binding_1[2]
if rest == nil then
	local _exp = { 1 }
	local _arg0 = function(x)
		return x * head
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	rest = _newValue
end
print(i, z, head, rest)
local function sum(_param)
	local n = _param.n
	local z = _param.z
	if z == nil then
		local _exp = { 1 }
		local _arg0 = function(x)
			return x * n + 1
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		z = #_newValue
	end
	return n + z
end
-- A default that calls its own function: a plain call only gives what it returns.
local function again(x, y)
	if x == nil then
		x = 1
	end
	if y == nil then
		y = again(1, 2)
	end
	return x + y
end
local second
local function first(x)
	if x == nil then
		x = second(1)
	end
	return x
end
function second(y)
	if y == nil then
		y = first(1)
	end
	return y
end
return {
	later = later,
	parts = parts,
	made = made,
	typed = typed,
	outer = outer,
	sum = sum,
	again = again,
	first = first,
	second = second,
	nested = nested,
}
