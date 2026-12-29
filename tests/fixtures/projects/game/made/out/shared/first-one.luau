-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local second = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "second.one").second
local first = function()
	return second
end
local start = 1
return {
	first = first,
	start = start,
}
