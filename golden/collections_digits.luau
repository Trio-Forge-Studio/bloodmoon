-- Compiled with roblox-ts v3.0.0-dev-d850993
local _index = tonumber(digits)
local _exp = if _index ~= nil and (digits == "0" or string.match(digits, "^[1-9]%d*$") ~= nil) and _index >= 0 and _index % 1 == 0 and _index < #text then string.sub(text, _index + 1, _index + 1) else nil
local _index_1 = tonumber(either)
local _exp_1 = if _index_1 ~= nil and (type(either) == "number" or (either == "0" or string.match(either, "^[1-9]%d*$") ~= nil)) and _index_1 >= 0 and _index_1 % 1 == 0 and _index_1 < #text then string.sub(text, _index_1 + 1, _index_1 + 1) else nil
local _arg0 = get()
local _index_2 = tonumber(_arg0)
print(_exp, _exp_1, if _index_2 ~= nil and (_arg0 == "0" or string.match(_arg0, "^[1-9]%d*$") ~= nil) and _index_2 >= 0 and _index_2 % 1 == 0 and _index_2 < #text then string.sub(text, _index_2 + 1, _index_2 + 1) else nil)
print(list[digits + 1], list[either + 1], pair[digits + 1], table[digits], table[either])
local _result = text
if _result ~= nil then
	local _index_3 = tonumber(digits)
	_result = if _index_3 ~= nil and (digits == "0" or string.match(digits, "^[1-9]%d*$") ~= nil) and _index_3 >= 0 and _index_3 % 1 == 0 and _index_3 < #_result then string.sub(_result, _index_3 + 1, _index_3 + 1) else nil
end
local _result_1 = list
if _result_1 ~= nil then
	_result_1 = _result_1[digits + 1]
end
print(_result, _result_1)
if maybe ~= nil then
	local _index_3 = tonumber(maybe)
	print(if _index_3 ~= nil and (type(maybe) == "number" or (maybe == "0" or string.match(maybe, "^[1-9]%d*$") ~= nil)) and _index_3 >= 0 and _index_3 % 1 == 0 and _index_3 < #text then string.sub(text, _index_3 + 1, _index_3 + 1) else nil, list[maybe + 1])
end
list[digits + 1] = "x"
return nil
