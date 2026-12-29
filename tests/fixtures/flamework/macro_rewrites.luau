-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Macros that call another function of @flamework/core, found through `{@link}`.
local Flamework_1 = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Flamework
-- @metadata macro {@link Flamework._implements intrinsic-flamework-rewrite}
-- @metadata macro {@link nowhere intrinsic-flamework-rewrite}
local thing = {
	size = 1,
}
print(Flamework_1._implements(thing, "macro_rewrites@Thing"), Flamework_1._implements(thing, "macro_rewrites@Thing"), broken("macro_rewrites@Thing"))
Flamework_1._addPaths("$ps:a/b")
return nil
