-- Compiled with roblox-ts v3.0.0-dev-d850993
-- TypeScript wants parentheses where `??` meets `&&` or `||`, but not everywhere.
local none = nil
local zero = 0
local one = 1
local held
local _condition = none
if not (_condition ~= 0 and _condition == _condition and _condition) then
	_condition = zero
end
local _condition_1 = _condition
if _condition_1 == nil then
	_condition_1 = one
end
held = _condition_1
print(held)
local _condition_2 = one
if _condition_2 ~= 0 and _condition_2 == _condition_2 and _condition_2 then
	_condition_2 = none
end
local _condition_3 = _condition_2
if _condition_3 == nil then
	_condition_3 = 2
end
held = _condition_3
print(held)
local _condition_4 = none
if _condition_4 == nil then
	local _condition_5 = one
	if _condition_5 ~= 0 and _condition_5 == _condition_5 and _condition_5 then
		_condition_5 = zero
	end
	_condition_4 = _condition_5
end
held = _condition_4
print(held)
if held == nil then
	local _condition_5 = none
	if _condition_5 ~= 0 and _condition_5 == _condition_5 and _condition_5 then
		_condition_5 = one
	end
	local _condition_6 = _condition_5
	if _condition_6 == nil then
		_condition_6 = 3
	end
	held = _condition_6
end
print(held)
local _condition_5 = none
if not (_condition_5 ~= 0 and _condition_5 == _condition_5 and _condition_5) then
	_condition_5 = one
end
local _condition_6 = _condition_5
if _condition_6 == nil then
	_condition_6 = zero
	if _condition_6 == nil then
		_condition_6 = 4
	end
end
print(_condition_6)
local _condition_7 = none
if _condition_7 == nil then
	_condition_7 = zero
end
local _condition_8 = _condition_7
if not (_condition_8 ~= 0 and _condition_8 == _condition_8 and _condition_8) then
	_condition_8 = one
end
local _condition_9 = none
if _condition_9 == nil then
	local _condition_10 = zero
	if not (_condition_10 ~= 0 and _condition_10 == _condition_10 and _condition_10) then
		_condition_10 = one
	end
	_condition_9 = _condition_10
end
print(_condition_8, _condition_9)
return nil
