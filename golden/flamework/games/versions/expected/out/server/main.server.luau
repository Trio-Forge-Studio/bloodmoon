-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Flamework = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Flamework
local crate = TS.import(script, game:GetService("ServerScriptService"), "TS", "moods").crate
Flamework._addPaths({ { "ServerScriptService", "TS" } })
print(crate:open())
Flamework.ignite()
