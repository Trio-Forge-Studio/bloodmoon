-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `await(...)` at the top of a module, where TypeScript reads a call before it knows better.
local later = TS.async(function(value)
	return value + 1
end)
local after = TS.await(later(1))
print(after)
return {
	after = after,
}
