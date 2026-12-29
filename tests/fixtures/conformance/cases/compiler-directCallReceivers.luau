-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function original(value)
	return value + 1
end
local callback = original
callback(41)
local function method(self, value)
	return value + 1
end
method(nil, 41)
local optional = (function()
	return method
end)()
local _result = optional
if _result ~= nil then
	_result(nil, 41)
end
local adapted = function(value)
	return method(nil, value)
end
adapted(41)
return nil
