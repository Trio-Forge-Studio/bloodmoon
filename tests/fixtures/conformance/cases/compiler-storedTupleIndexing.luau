-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local tuple = { pair(8) }
local function key()
	tuple = { pair(9) }
	return 1
end
local function plainKey()
	return 1
end
local saved = tuple
local plain = tuple[plainKey() + 1]
local _exp = tuple
local original = _exp[key() + 1]
local stable = saved[key() + 1]
return nil
