-- Compiled with roblox-ts v3.0.0-dev-d850993
local i = 0
local A
local A
do
	local _inverse = {}
	A = setmetatable({}, {
		__index = _inverse,
	})
	local _value = f(1)
	A.X = _value
	_inverse[_value] = "X"
	local _value_1 = A.X + f(2)
	A.Y = _value_1
	_inverse[_value_1] = "Y"
	local _original = i
	i += 1
	A.Z = _original
	_inverse[_original] = "Z"
	local _value_2 = if i > 0 then f(3) else f(4)
	A.W = _value_2
	_inverse[_value_2] = "W"
end
local B
do
	local _inverse = {}
	B = setmetatable({}, {
		__index = _inverse,
	})
	local _value = #{ 1, 2 }
	B.P = _value
	_inverse[_value] = "P"
	local _value_1 = #"abc"
	B.Q = _value_1
	_inverse[_value_1] = "Q"
	local _value_2 = #`{i}`
	B.R = _value_2
	_inverse[_value_2] = "R"
end
local S = {
	A = "a",
	B = "bc",
	C = "xy",
}
local _exp = A.X
local _exp_1 = A[f(1)]
local _original = i
i += 1
local _exp_2 = A[_original]
local _exp_3 = B.P
local _original_1 = i
i += 1
print(_exp, _exp_1, _exp_2, _exp_3 + _original_1, i, S.C)
local N = {}
do
	local _container = N
	_container.v = 1
	local arr = { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40 }
	_container.arr = arr
	local function bump()
		local _original_2 = _container.v
		_container.v += 1
		return _original_2
	end
	_container.bump = bump
	local E
	do
		local _inverse = {}
		E = setmetatable({}, {
			__index = _inverse,
		})
		local _value = _container.v
		E.K = _value
		_inverse[_value] = "K"
	end
	_container.E = E
end
local _exp_4 = N.v
local _exp_5 = N.bump()
local _exp_6 = N.v
local _exp_7 = N.E.K
local _exp_8 = N.E[N.v]
local _exp_9 = N.arr
local _original_2 = N.v
N.v += 1
print(_exp_4, _exp_5, _exp_6, _exp_7, _exp_8, _exp_9[_original_2 + 1])
N.v += N.bump()
N.v = N.bump() + N.v
N.arr[N.v + 1] += N.bump()
N.arr[N.bump() + 1] += 1
local _object = {
	a = N.v,
	b = N.bump(),
	c = N.v,
}
local _left = N.E.K
local _original_3 = N.v
N.v += 1
_object[_left] = _original_3
local o = _object
print(o)
local _exp_10 = N.arr
local _arg0 = function(x)
	return x + N.v
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp_10)
for _k, _v in _exp_10 do
	_newValue[_k] = _arg0(_v, _k - 1, _exp_10)
end
-- ▲ ReadonlyArray.map ▲
local _exp_11 = N.arr
table.insert(_exp_11, N.v)
print(_newValue, #_exp_11, #N.arr)
local P = {}
do
	local _container = P
	if _container.q == nil then
		_container.q = 3
	end
	local _exp_12 = _container.q
	local _original_4 = _container.q
	_container.q += 1
	_container.q = _exp_12 + f(_original_4)
	local _result
	if _container.q > 1 then
		local _original_5 = _container.q
		_container.q += 1
		_result = _original_5
	else
		local _original_5 = _container.q
		_container.q -= 1
		_result = _original_5
	end
	local r = _result
	_container.r = r
end
local _condition = P.q
if _condition == nil then
	local _original_4 = N.v
	N.v += 1
	_condition = _original_4
end
print(_condition, P.r, P.q, -P.q, N.v == P.q)
local Al = N.E
print(Al.K, Al[N.v], N.bump(), Al.K)
local va = N.arr
local _exp_12 = va[1]
local _original_4 = N.v
N.v += 1
print(_exp_12, _original_4, va[N.v + 1])
local function g(x, y, z)
	if x == nil then
		x = N.v
	end
	if y == nil then
		y = N.bump()
	end
	if z == nil then
		z = A.Z
	end
	return x + y + z
end
print(g(N.v, N.bump()))
local _exp_13 = `{N.v} {N.bump()} {N.v}`
local _array = { N.v, N.bump(), N.v }
local _length = #_array
local _array_1 = N.arr
local _Length = #_array_1
table.move(_array_1, 1, _Length, _length + 1, _array)
_length += _Length
_array[_length + 1] = N.v
print(_exp_13, _array)
N.bump()
local _ = N.v
local _1 = A.X
local _2 = N.arr[1]
N.v += 1
local _3 = nil
if N.v > 1 and N.bump() > 2 or N.v < 0 then
	print(1)
end
while true do
	local _original_5 = N.v
	N.v += 1
	if not (_original_5 < 3) then
		break
	end
	print(N.v)
end
local _exp_14 = N.v
repeat
	if _exp_14 == N.E.K then
		print(1)
		break
	end
	local _caseValue = N.bump()
	if _exp_14 == _caseValue then
		print(2)
	end
until true
local cond = if N.v > 0 then N.bump() else N.v
print(cond)
return nil
