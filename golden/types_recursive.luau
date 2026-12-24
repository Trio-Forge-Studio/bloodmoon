-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Lists whose elements may be such lists again.
local function count(tree)
	local seen = tree
	local at = seen
	if type(at) == "string" then
		return 1
	end
	local sum = 0
	for _, part in at do
		sum += count(part)
	end
	at = ""
	return sum
end
print(count({ "a", { "b", { "c", "d" } }, {} }))
return nil
