-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `temps` with loops that end.
local _exp = 1
local _result = 2
local _exp_1 = { 1, 2 }
local _arg0 = function(v)
	return v + _exp
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp_1)
for _k, _v in _exp_1 do
	_newValue[_k] = _arg0(_v, _k - 1, _exp_1)
end
-- ▲ ReadonlyArray.map ▲
local result = _newValue
local function outer(value)
	local _value = value
	local _exp_2 = { value, _value }
	local _arg0_1 = function(v)
		return v > 0
	end
	-- ▼ ReadonlyArray.filter ▼
	local _newValue_1 = {}
	local _length = 0
	for _k, _v in _exp_2 do
		if _arg0_1(_v, _k - 1, _exp_2) == true then
			_length += 1
			_newValue_1[_length] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	local list = _newValue_1
	local _arg0_2 = function(v)
		return v > 1
	end
	-- ▼ ReadonlyArray.filter ▼
	local _newValue_2 = {}
	local _length_1 = 0
	for _k, _v in list do
		if _arg0_2(_v, _k - 1, list) == true then
			_length_1 += 1
			_newValue_2[_length_1] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	local list2 = _newValue_2
	do
		local _arg0_3 = function(v)
			local _arg0_4 = function(w)
				return v * w + _result
			end
			-- ▼ ReadonlyArray.map ▼
			local _newValue_3 = table.create(#list2)
			for _k, _v in list2 do
				_newValue_3[_k] = _arg0_4(_v, _k - 1, list2)
			end
			-- ▲ ReadonlyArray.map ▲
			return _newValue_3
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue_3 = table.create(#list2)
		for _k, _v in list2 do
			_newValue_3[_k] = _arg0_3(_v, _k - 1, list2)
		end
		-- ▲ ReadonlyArray.map ▲
		local list3 = _newValue_3
		print(#list3)
	end
	local _arg0_3 = function(v)
		return { v, v }
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue_3 = table.create(#list2)
	for _k, _v in list2 do
		_newValue_3[_k] = _arg0_3(_v, _k - 1, list2)
	end
	-- ▲ ReadonlyArray.map ▲
	local _arg0_4 = function(_param)
		local a = _param[1]
		local b = _param[2]
		return a + b
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue_4 = table.create(#_newValue_3)
	for _k, _v in _newValue_3 do
		_newValue_4[_k] = _arg0_4(_v, _k - 1, _newValue_3)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue_4
end
if s ~= "" and s then
	print(s)
end
local _value = string.sub(s, 1)
if _value ~= "" and _value then
	print(1)
end
local _value_1 = #outer(1)
if _value_1 ~= 0 and _value_1 == _value_1 and _value_1 then
	print(2)
else
	local _value_2 = outer(2)[1]
	if _value_2 ~= 0 and _value_2 == _value_2 and _value_2 then
		print(3)
	end
end
local rounds = 0
while true do
	local _value_2 = outer(3)[rounds + 1]
	if not (_value_2 ~= 0 and _value_2 == _value_2 and _value_2) then
		break
	end
	local _original = rounds
	rounds += 1
	print(4, _original)
end
repeat
	do
		print(5)
	end
	local _exp_2 = outer(4)
	rounds += 1
	local _value_2 = _exp_2[rounds + 1]
until not (_value_2 ~= 0 and _value_2 == _value_2 and _value_2)
local _condition = outer(1)[1]
if not (_condition ~= 0 and _condition == _condition and _condition) then
	_condition = 2
end
local t1 = _condition
local _condition_1 = s
if not (_condition_1 ~= "" and _condition_1) then
	_condition_1 = outer(1)[1]
	if not (_condition_1 ~= 0 and _condition_1 == _condition_1 and _condition_1) then
		_condition_1 = "z"
	end
end
local t2 = _condition_1
local _condition_2 = s
if _condition_2 ~= "" and _condition_2 then
	_condition_2 = outer(2)[1]
end
local _condition_3 = _condition_2
if not (_condition_3 ~= 0 and _condition_3 == _condition_3 and _condition_3 ~= "" and _condition_3) then
	local _condition_4 = s
	if _condition_4 ~= "" and _condition_4 then
		_condition_4 = 1
	end
	_condition_3 = _condition_4
end
local t3 = _condition_3
local _value_2 = string.sub(s, 2)
local _condition_4 = not (_value_2 ~= "" and _value_2)
if _condition_4 then
	local _value_3 = outer(1)[1]
	_condition_4 = not (_value_3 ~= 0 and _value_3 == _value_3 and _value_3)
end
local t4 = _condition_4
local c = 0
local _original = c
c += 1
local _condition_5 = _original
if not (_condition_5 ~= 0 and _condition_5 == _condition_5 and _condition_5) then
	local _original_1 = c
	c += 1
	_condition_5 = _original_1
	if not (_condition_5 ~= 0 and _condition_5 == _condition_5 and _condition_5) then
		local _original_2 = c
		c += 1
		_condition_5 = _original_2
	end
end
local t5 = _condition_5
local _original_1 = c
c += 1
local _condition_6 = _original_1
if _condition_6 ~= 0 and _condition_6 == _condition_6 and _condition_6 then
	local _original_2 = c
	c += 1
	_condition_6 = _original_2
end
local t6 = _condition_6
local _original_2 = c
c += 1
local _original_3 = c
c += 1
local _exp_2 = { _original_2, _original_3, c }
local _arg0_1 = function(v)
	local _original_4 = c
	c += 1
	return v + _original_4
end
-- ▼ ReadonlyArray.map ▼
local _newValue_1 = table.create(#_exp_2)
for _k, _v in _exp_2 do
	_newValue_1[_k] = _arg0_1(_v, _k - 1, _exp_2)
end
-- ▲ ReadonlyArray.map ▲
local t7 = _newValue_1
local _object = {
	a = c,
}
local _left = "b"
local _original_4 = c
c += 1
_object[_left] = _original_4
local _left_1 = "c"
local _object_1 = {}
local _left_2 = "d"
local _original_5 = c
c += 1
_object_1[_left_2] = _original_5
_object[_left_1] = _object_1
local t8 = _object
local _result_1
if c > 2 then
	local _result_2
	if c > 3 then
		local _original_6 = c
		c += 1
		_result_2 = _original_6
	else
		_result_2 = 1
	end
	_result_1 = _result_2
else
	local _original_6 = c
	c -= 1
	_result_1 = _original_6
end
local t9 = _result_1
local _original_6 = c
c += 1
local _exp_3 = outer(_original_6)
local _arg0_2 = function(v)
	return v
end
-- ▼ ReadonlyArray.map ▼
local _newValue_2 = table.create(#_exp_3)
for _k, _v in _exp_3 do
	_newValue_2[_k] = _arg0_2(_v, _k - 1, _exp_3)
end
-- ▲ ReadonlyArray.map ▲
local _exp_4 = outer(c)
local _original_7 = c
c += 1
table.insert(_exp_4, _original_7)
print(_newValue_2, #_exp_4, result, t1, t2, t3, t4, t5, t6, t7, t8, t9)
return nil
