-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Shrunk from generated programs: the types of `&&`, `||`, `??` and templates, and what
-- roblox-ts does with them.
local num = fn()
-- A side that always decides is the whole type.
local letter = "a"
print((letter or 1) .. "a")
local _arg0 = (function()
	return 1 or {}
end)()
assert(_arg0 ~= 0 and _arg0 == _arg0 and _arg0)
if `\n{1}\}{"b"}\t` then
	print("constant template")
end
local two = 2
if `{two}` then
	print("constant name")
end
local _value = `{num}`
if _value ~= "" and _value then
	print("not constant")
end
-- Past `??`, the left is known to be missing.
local _condition = num
if _condition == nil then
	_condition = num or 1
end
print(_condition)
-- The right side takes after the left when nothing else says.
local either = fo() or {
	f = function(x)
		return x
	end,
}
local _ = fo() or {
	m = function(self, n)
		return n
	end,
}
local nothing = nil
local blank = ""
local _binding = nothing or {}
local first = _binding[1]
local _condition_1 = blank
if not (_condition_1 ~= "" and _condition_1) then
	_condition_1 = {}
end
local second = _condition_1[1]
print(first, second, either)
-- Called where it is written.
print(((function(x)
	return x
end)()), (function(x, y)
	return x
end)(1), (function(...)
	local xs = { ... }
	return xs
end)(1, "a"), (function(x)
	if x == nil then
		x = 1
	end
	return x
end)())
-- `undefined` compares with everything.
local _exp = num
repeat
	if _exp == nil then
	end
until true
-- An empty array's items are neither strings nor numbers.
local _exp_1 = {}
-- ▼ ReadonlyArray.join ▼
local _result = table.create(#_exp_1)
for _k, _v in _exp_1 do
	_result[_k] = tostring(_v)
end
-- ▲ ReadonlyArray.join ▲
local _exp_2 = table.concat(_result, ", ")
local _exp_3 = {}
local _arg0_1 = function()
	return 1
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp_3)
for _k, _v in _exp_3 do
	_newValue[_k] = _arg0_1(_v, _k - 1, _exp_3)
end
-- ▲ ReadonlyArray.map ▲
print(_exp_2, table.concat(_newValue, ", "))
local _result_1 = maybe
if _result_1 ~= nil then
	_result_1 = table.concat(_result_1, ", ")
end
-- ▼ ReadonlyArray.join ▼
local _result_2 = table.create(#maybe)
for _k, _v in maybe do
	_result_2[_k] = tostring(_v)
end
-- ▲ ReadonlyArray.join ▲
print(_result_1, table.concat(_result_2, ", "))
-- `NonNullable` leaves a number alone.
local _exp_4 = { num }
-- ▼ ReadonlyArray.filterUndefined ▼
local _length = 0
for _i in _exp_4 do
	if _i > _length then
		_length = _i
	end
end
local _result_3 = {}
local _resultLength = 0
for _i = 1, _length do
	local _v = _exp_4[_i]
	if _v ~= nil then
		_resultLength += 1
		_result_3[_resultLength] = _v
	end
end
-- ▲ ReadonlyArray.filterUndefined ▲
local kept = _result_3
local _exp_5 = { 1 }
local _arg0_2 = function(x)
	return x
end
-- ▼ ReadonlyArray.mapFiltered ▼
local _newValue_1 = {}
local _length_1 = 0
for _k, _v in _exp_5 do
	local _result_4 = _arg0_2(_v, _k - 1, _exp_5)
	if _result_4 ~= nil then
		_length_1 += 1
		_newValue_1[_length_1] = _result_4
	end
end
-- ▲ ReadonlyArray.mapFiltered ▲
print(-_newValue_1[1], kept)
fo()[1] = nil
kept[1] = nil
-- A literal fits a number index with whatever other names it has.
local literal = {
	n = 1,
	xs = {},
	f = function(x)
		return x
	end,
	m = function(self)
		return 1
	end,
	[3] = "c",
}
local _result_4 = nil
if _result_4 ~= nil then
	_result_4 = _result_4[2]
end
print(literal, _result_4)
-- Parentheses hide the object from roblox-ts, which works it out twice.
kept[1] = 1
kept[2] = 2
local _exp_6 = fo()
local _value_1 = _exp_6.z
if not (_value_1 ~= 0 and _value_1 == _value_1 and _value_1) then
	_exp_6.z = 1
end
local _exp_7 = fo()
_exp_7.n += 1
local _exp_8 = _exp_7.n
local _exp_9 = fo()
local _original = _exp_9.n
_exp_9.n += 1
local _index = fn() + 1
local _original_1 = kept[_index]
kept[_index] -= 1
local _exp_10 = fo()
_exp_10.o = fo()
print(_exp_8, _original, _original_1, (_exp_10.o))
fo().n += 1
local function own(self_)
	if self_ == nil then
		self_ = own
	end
	return 1
end
print(own(), if typeof(num) then 1 else 2)
return nil
