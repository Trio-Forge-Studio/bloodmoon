-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out", "prelude").t
local Flamework = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Flamework
local _moods = TS.import(script, game:GetService("ServerScriptService"), "TS", "moods")
local crate = _moods.crate
local isMood = _moods.isMood
local Crate = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "moods").Crate
-- A second file with guards. The crate of the first one is still a `Crate` here.
local isLid = Flamework.createGuard(t.interface({
	lid = t.interface({
		mood = t.literalList({ "calm", "angry", "asleep" }),
		weight = t.union(t.string, t.number),
	}),
	at = t.union(t.Vector3, t.CFrame),
}))
local isMark = Flamework.createGuard(t.literalList({ "calm", "angry", "left", 3 }))
local function under(x, lid)
	if isLid(x) and isMood(x.lid.mood) then
		return Crate.new(x.lid.mood)
	end
	return if isMark(lid.weight) then crate else Crate.new(lid.mood)
end
return {
	under = under,
}
