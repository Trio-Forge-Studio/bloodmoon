-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `NaN` as a key.
local scores = {}
print("set:", (pcall(function()
	scores[0 / 0] = 7
	return scores
end)))
print("get:", (scores[0 / 0]))
local seen = {}
print("add:", (pcall(function()
	seen[0 / 0] = true
	return seen
end)))
print("has:", seen[0 / 0] ~= nil)
return nil
