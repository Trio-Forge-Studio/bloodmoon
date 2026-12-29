-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The program has a variable that is called as the function of Luau with which `text[key]` makes a number of a key.
local tonumber = function(value)
	return `<{value}>`
end
local text = "abcd"
local keys = { "0", "3", "4", "-1", "1.5", "01", "1e0" }
for _, key in keys do
	print(key, if (key == "0" or string.match(key, "^[1-9]%d*$") ~= nil) and key + 0 >= 0 and (key + 0) % 1 == 0 and key + 0 < #text then string.sub(text, key + 1, key + 1) else nil, tonumber(key))
end
local mixed = { 0, "1", 2, "3", 9, "9", 0.5, -1 }
for _, key in mixed do
	print(key, if (type(key) == "number" or (key == "0" or string.match(key, "^[1-9]%d*$") ~= nil)) and key + 0 >= 0 and (key + 0) % 1 == 0 and key + 0 < #text then string.sub(text, key + 1, key + 1) else nil)
end
local turns = 0
local turn = function()
	turns += 1
	return `{turns}`
end
local _arg0 = turn()
local _exp = if (_arg0 == "0" or string.match(_arg0, "^[1-9]%d*$") ~= nil) and _arg0 + 0 >= 0 and (_arg0 + 0) % 1 == 0 and _arg0 + 0 < #text then string.sub(text, _arg0 + 1, _arg0 + 1) else nil
local _arg0_1 = turn()
print(_exp, if (_arg0_1 == "0" or string.match(_arg0_1, "^[1-9]%d*$") ~= nil) and _arg0_1 + 0 >= 0 and (_arg0_1 + 0) % 1 == 0 and _arg0_1 + 0 < #text then string.sub(text, _arg0_1 + 1, _arg0_1 + 1) else nil, turns)
local maybe = (if turns > 5 then nil else text)
local _result = maybe
if _result ~= nil then
	local _arg0_2 = turn()
	_result = if (_arg0_2 == "0" or string.match(_arg0_2, "^[1-9]%d*$") ~= nil) and _arg0_2 + 0 >= 0 and (_arg0_2 + 0) % 1 == 0 and _arg0_2 + 0 < #_result then string.sub(_result, _arg0_2 + 1, _arg0_2 + 1) else nil
end
print(_result, turns)
local inside = function(tonumber)
	return if (tonumber == "0" or string.match(tonumber, "^[1-9]%d*$") ~= nil) and tonumber + 0 >= 0 and (tonumber + 0) % 1 == 0 and tonumber + 0 < #text then string.sub(text, tonumber + 1, tonumber + 1) else nil
end
print(inside("2"), inside("7"))
return nil
