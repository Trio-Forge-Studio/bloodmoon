-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `in` asks a list for its places as JavaScript counts them, from 0.
local pick = function(value)
	return value
end
local pair = pick({ 10, "ten" })
print("tuple", pair[1] ~= nil, pair[2] ~= nil, pair[3] ~= nil)
print("text", pair["0" + 1] ~= nil, pair["1" + 1] ~= nil)
local list = pick({ 10, 20 })
print("list", list[1] ~= nil, list[2] ~= nil, list[3] ~= nil)
local at = pick(0)
print("value", list[at + 1] ~= nil)
return nil
