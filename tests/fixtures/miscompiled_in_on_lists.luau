-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `in` asks a list for its place as it stands in Luau, where the first is 1.
local pick = function(value)
	return value
end
local pair = pick({ 10, "ten" })
print("tuple", pair[0] ~= nil, pair[1] ~= nil, pair[2] ~= nil)
print("text", pair["0"] ~= nil, pair["1"] ~= nil)
local list = pick({ 10, 20 })
print("list", list[0] ~= nil, list[1] ~= nil, list[2] ~= nil)
local at = pick(0)
print("value", list[at] ~= nil)
return nil
