-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Flamework = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Flamework
local tools = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "kit", "out").tools
Flamework._addPathsGlob("src/server/**/*.ts")
Flamework._addPathsGlob("src/server/systems/**")
Flamework._addPathsGlob("src/server/serv*")
Flamework._addPathsGlob("src/server/*/index.ts")
Flamework._addPathsGlob("src/nowhere/*")
Flamework._addPathsGlob("src/**/a?pha/**/*")
print(tools)
Flamework.ignite()
