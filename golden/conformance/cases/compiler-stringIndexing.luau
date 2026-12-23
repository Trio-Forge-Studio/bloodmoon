-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value = "abc"
local function index()
	value = "xyz"
	return 0
end
local _exp = value
local _arg0 = index()
local byte = if _arg0 >= 0 and _arg0 % 1 == 0 and _arg0 < #_exp then string.sub(_exp, _arg0 + 1, _arg0 + 1) else nil
return {
	byte = byte,
}
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(value, index)
	return if index >= 0 and index % 1 == 0 and index < #value then string.sub(value, index + 1, index + 1) else nil
end
return {
	read = read,
}
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(value, index)
	local _index = tonumber(index)
	return if _index ~= nil and (index == "0" or string.match(index, "^[1-9]%d*$") ~= nil) and _index >= 0 and _index % 1 == 0 and _index < #value then string.sub(value, _index + 1, _index + 1) else nil
end
local first = if 0 < #"abc" then string.sub("abc", 1, 1) else nil
return {
	read = read,
	first = first,
}
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local index = 0
local _exp = value()
local _original = index
index += 1
local byte = if _original >= 0 and _original % 1 == 0 and _original < #_exp then string.sub(_exp, _original + 1, _original + 1) else nil
return {
	byte = byte,
}
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _exp = value()
local _arg0 = index()
local byte = if _arg0 >= 0 and _arg0 % 1 == 0 and _arg0 < #_exp then string.sub(_exp, _arg0 + 1, _arg0 + 1) else nil
return {
	byte = byte,
}
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
value()
local negative = nil
value()
local fractional = nil
return {
	negative = negative,
	fractional = fractional,
}
-- CASE 7
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(value)
	local _result = value
	if _result ~= nil then
		local _arg0 = index()
		_result = if _arg0 >= 0 and _arg0 % 1 == 0 and _arg0 < #_result then string.sub(_result, _arg0 + 1, _arg0 + 1) else nil
	end
	return _result
end
return {
	read = read,
}
-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _exp = value()
local _arg0 = index()
local _ = if _arg0 >= 0 and _arg0 % 1 == 0 and _arg0 < #_exp then string.sub(_exp, _arg0 + 1, _arg0 + 1) else nil
return nil
-- CASE 9
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(value, index)
	local _index = tonumber(index)
	return if _index ~= nil and (type(index) == "number" or (index == "0" or string.match(index, "^[1-9]%d*$") ~= nil)) and _index >= 0 and _index % 1 == 0 and _index < #value then string.sub(value, _index + 1, _index + 1) else nil
end
return {
	read = read,
}
-- CASE 10
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _binding = "abc"
local _matcher = string.gmatch(_binding, utf8.charpattern)
local first = _matcher()
_matcher()
local third = _matcher()
if third == nil then
	third = "fallback"
end
local _rest = {}
for _char in _matcher do
	table.insert(_rest, _char)
end
local rest = _rest
return {
	first = first,
	third = third,
	rest = rest,
}
-- CASE 11
-- Compiled with roblox-ts v3.0.0-dev-d850993
local first = if 0 < #value then string.sub(value, 1, 1) else nil
local second = if 1 < #value then string.sub(value, 2, 2) else nil
local missing = if 5 < #value then string.sub(value, 6, 6) else nil
if missing == nil then
	missing = "fallback"
end
return {
	first = first,
	second = second,
	missing = missing,
}
-- CASE 12
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(value)
	return if 0 < #value then string.sub(value, 1, 1) else nil
end
local function readOffset(value)
	return if 1_0 < #value then string.sub(value, 11, 11) else nil
end
return {
	read = read,
	readOffset = readOffset,
}
