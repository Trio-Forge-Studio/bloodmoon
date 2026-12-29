-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local Flamework = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Flamework
-- Compiled before `client/screen.ts`, so "victory" is the first of its union.
local best = "victory"
local isOutcome = Flamework.createGuard(t.literalList({ "victory", "defeat", "abandoned" }))
return {
	best = best,
	isOutcome = isOutcome,
}
