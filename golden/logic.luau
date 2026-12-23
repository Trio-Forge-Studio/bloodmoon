-- Compiled with roblox-ts v3.0.0
local _condition = maybeStr
if not (_condition ~= "" and _condition) then
	_condition = "d"
end
local a = _condition
local _condition_1 = maybeStr
if _condition_1 == nil then
	_condition_1 = "d"
end
local b = _condition_1
local _condition_2 = maybeFlag
if _condition_2 == nil then
	_condition_2 = true
end
local c = _condition_2
local d = flag and maybeStr
local _condition_3 = maybeNum
if _condition_3 ~= 0 and _condition_3 == _condition_3 and _condition_3 then
	_condition_3 = maybeStr
	if _condition_3 ~= "" and _condition_3 then
		_condition_3 = flag
	end
end
local e = _condition_3
local f = flag or maybeFlag or a == "x"
if maybeStr ~= "" and maybeStr then
	print(1)
end
if not (maybeStr ~= "" and maybeStr) then
	print(2)
end
if maybeNum ~= nil and maybeNum > 2 then
	print(3)
end
local _condition_4 = maybeNum
if _condition_4 ~= 0 and _condition_4 == _condition_4 and _condition_4 then
	_condition_4 = flag
end
if _condition_4 ~= 0 and _condition_4 == _condition_4 and _condition_4 then
	print(4)
else
	local _condition_5 = maybeStr
	if not (_condition_5 ~= "" and _condition_5) then
		_condition_5 = flag
	end
	if _condition_5 ~= "" and _condition_5 then
		print(5)
	else
		print(6)
	end
end
local k = 0
local _condition_5 = flag
if _condition_5 then
	local _original = k
	k += 1
	_condition_5 = _original
end
local g = _condition_5
local _result
if flag then
	local _original = k
	k += 1
	_result = _original
else
	_result = 2
end
local h = _result
local j = if maybeStr ~= "" and maybeStr then "y" else "n"
local l = maybeStr
if l == nil then
	l = "z"
end
local m = maybeNum
local _condition_6 = m
if not (m ~= 0 and m == m and m) then
	_condition_6 = 3
end
m = _condition_6
local _condition_7 = m
if m ~= 0 and m == m and m then
	_condition_7 = 4
end
m = _condition_7
if obj and obj.a then
	print(obj.a.b)
end
while k < 10 and flag do
	k += 1
end
while true do
	local _original = k
	k += 1
	if not (_original < 20) then
		break
	end
	print(k)
end
repeat
	do
		k -= 1
	end
until not (k > 0 and not flag)
print(a, b, c, d, e, f, g, h, j, l, m, flag == true, not flag or not maybeFlag)
return nil
