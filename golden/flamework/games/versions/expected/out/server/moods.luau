-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out", "prelude").t
local Flamework = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Flamework
local Crate = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "moods").Crate
-- The project has another `@rbxts/t` than `@flamework/core`, so guards come from the latter's prelude,
-- which nothing in the source asks for. "asleep" is made first of its union here.
local last = "asleep"
local isMood = Flamework.createGuard(t.literalList({ "calm", "angry", "asleep" }))
local crate = Crate.new("calm")
return {
	last = last,
	isMood = isMood,
	crate = crate,
}
