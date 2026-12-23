-- Compiled with roblox-ts v3.0.0-dev-d850993
local values = { 1, 2, 3 }
-- ▼ Array.pop ▼
local _length = #values
local _result = values[_length]
values[_length] = nil
-- ▲ Array.pop ▲
local default = _result
return {
	default = default,
}
