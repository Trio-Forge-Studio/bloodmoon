-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Shrunk from generated programs: names inside what a `for` goes over, `never` as an array,
-- functions called where they are written, and what a cast hides from flow.
local Mixed
do
	local _inverse = {}
	Mixed = setmetatable({}, {
		__index = _inverse,
	})
	local _value = fn()
	Mixed.A = _value
	_inverse[_value] = "A"
	Mixed.B = 1
	_inverse[1] = "B"
end
-- roblox-ts numbers the temporaries of what a loop goes over.
for _, r in (function()
	local _0 = 1
	local _1 = 2
	local _2 = { 1 }
	local _3 = function(v)
		return v
	end
	-- ▼ ReadonlyArray.map ▼
	local _4 = table.create(#_2)
	for _5, _6 in _2 do
		_4[_5] = _3(_6, _5 - 1, _2)
	end
	-- ▲ ReadonlyArray.map ▲
	local x = _4
	return x
end)() do
	print(r)
end
local _exp = { 1 }
local _arg0 = function(v)
	return v
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp)
for _k, _v in _exp do
	_newValue[_k] = _arg0(_v, _k - 1, _exp)
end
-- ▲ ReadonlyArray.map ▲
local twice = _newValue
for _, r in (function()
	local i = 0
	for _7, x in (function()
		local j = 0
		local _8 = j
		j += 1
		local _9 = i
		i += 1
		local _10 = i
		i += 1
		return { _8, _9, _10 }
	end)() do
		local _11 = i
		i += 1
		local _12 = i
		i += 1
		print(_11 + _12, x)
	end
	local _13 = i
	i += 1
	return { _13 }
end)() do
	print(r, twice)
end
-- `never` can go where an array is wanted.
local one = 1
local _condition = one
if not _condition then
	local _array = {}
	local _length = #_array
	table.move(one, 1, #one, _length + 1, _array)
	_condition = _array
end
print(_condition)
local list = fo().xs
local _set = {}
local _condition_1 = list
if not _condition_1 then
	local _array = {}
	local _length = #_array
	table.move(list, 1, #list, _length + 1, _array)
	_condition_1 = _array
end
for _, _v in _condition_1 do
	_set[_v] = true
end
print(_set)
-- An empty array holds nothing, whatever is wanted.
local holder = fo()
holder.xs = {}
local _exp_1 = (holder.xs)
-- ▼ Array.pop ▼
local _length = #_exp_1
local _result = _exp_1[_length]
_exp_1[_length] = nil
-- ▲ Array.pop ▲
print(if _result then 1 else 2)
local numbers = {}
-- What is wanted of the call is wanted of the function.
local made = {
	n = 1,
	xs = {},
	f = (function()
		return function(x)
			return x + 1
		end
	end)(),
}
-- Members a program works out can be anything.
local _value = Outer.C
if _value ~= 0 and _value == _value and _value then
	print(Outer.A)
end
local _value_1 = Mixed.A
if _value_1 ~= 0 and _value_1 == _value_1 and _value_1 then
	print(Mixed.B)
end
local _exp_2 = fmap()
local _arg0_1 = function(value, key, whole)
	return print(value, key, whole)
end
for _k, _v in _exp_2 do
	_arg0_1(_v, _k, _exp_2)
end
-- A cast is a value of its own; an assignment and a comma stand for what they name.
local text = "a"
local _condition_2 = text
if _condition_2 == nil then
	_condition_2 = text .. tostring(1)
end
print(_condition_2)
local maybe = fn()
local _result_1 = fo().o
if _result_1 ~= nil then
	_result_1 = _result_1.n
end
maybe = _result_1
if maybe ~= nil then
	print(maybe + 1)
end
fn()
if maybe ~= 0 and maybe == maybe and maybe then
	print(maybe + 1)
end
-- No flow leads into a field.
local gone = fo()
gone.o = nil
local Fields
do
	Fields = setmetatable({}, {
		__tostring = function()
			return "Fields"
		end,
	})
	Fields.__index = Fields
	function Fields.new(...)
		local self = setmetatable({}, Fields)
		return self:constructor(...) or self
	end
	function Fields:constructor()
		local _result_2 = gone.o
		if _result_2 ~= nil then
			_result_2 = _result_2.o
			if _result_2 ~= nil then
				_result_2 = _result_2.n
			end
		end
		self.second = _result_2
	end
	local _result_2 = gone.o
	if _result_2 ~= nil then
		_result_2 = _result_2.o
		if _result_2 ~= nil then
			_result_2 = _result_2.n
		end
	end
	Fields.first = _result_2
end
local function calls(n)
	if n == nil then
		n = calls()
	end
	return 7 + n
end
-- Members of an enum do not narrow, and a keyword type takes no arguments.
local _condition_3 = Outer.C
if _condition_3 == nil then
	_condition_3 = Outer.C
	if _condition_3 == nil then
		_condition_3 = Outer
	end
end
print(_condition_3, "a" < "b")
local _exp_3 = text
repeat
	local _fallthrough = false
	if _exp_3 == Outer[Outer.B] then
		_fallthrough = true
	end
	if not _fallthrough then
		local _caseValue = Outer[(Outer.B)]
		_fallthrough = _exp_3 == _caseValue
	end
	if _fallthrough then
		print(1)
	end
until true
if maybe ~= 0 and maybe == maybe and maybe then
	local _ = 1
	-- roblox-ts writes this twice
else
	-- roblox-ts writes this twice
end
local Uses
do
	Uses = setmetatable({}, {
		__tostring = function()
			return "Uses"
		end,
	})
	Uses.__index = Uses
	function Uses.new(...)
		local self = setmetatable({}, Uses)
		return self:constructor(...) or self
	end
	function Uses:constructor()
		self.early = Uses:late(1)
	end
	function Uses:late(n)
		return n
	end
end
return {
	Uses = Uses,
	numbers = numbers,
	made = made,
	calls = calls,
	Fields = Fields,
}
