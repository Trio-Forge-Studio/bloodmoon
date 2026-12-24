-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local twice = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "twice").twice
local four = function(kept)
	return twice(kept) + twice(kept)
end
return {
	four = four,
}
