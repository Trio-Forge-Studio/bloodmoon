-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- A generator as the default export that has no name.
local function default(from)
	return TS.generator(function()
		coroutine.yield(from)
		coroutine.yield(from + 1)
		return "end"
	end)
end
return {
	default = default,
}
