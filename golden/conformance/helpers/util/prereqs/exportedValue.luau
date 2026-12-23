-- Compiled with roblox-ts v3.0.0-dev-d850993
local values = { 1, 2 }
local _object = {}
local _left = "value"
-- ▼ Array.pop ▼
local _length = #values
local _result = values[_length]
values[_length] = nil
-- ▲ Array.pop ▲
_object[_left] = _result
return _object
