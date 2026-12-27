-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- An `async` default export that has no name.
local default = TS.async(function(value)
	return (TS.await(value)) + 1
end)
return {
	default = default,
}
