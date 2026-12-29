-- Compiled with roblox-ts v3.0.0-dev-d850993
local i = 0
local _result = xs
if _result ~= nil then
	local _ = table.find(_result, bump()) ~= nil
end
local _result_1 = xs
if _result_1 ~= nil then
	local _original = i
	i += 1
	local _arg1 = bump()
	local _ = (table.find(_result_1, _original, math.max(0, if _arg1 <= -1 then #_result_1 + math.ceil(_arg1) else math.min(_arg1, #_result_1)) + 1) or 0) - 1
end
local _result_2 = value
if _result_2 ~= nil then
	local _ = _result_2 // divisors[bump()]
end
local _result_3 = value
if _result_3 ~= nil then
	i += 1
end
return nil
