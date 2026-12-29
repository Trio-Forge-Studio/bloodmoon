-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local tv = TS.import(script, game:GetService("ReplicatedStorage"), "include", "node_modules", "@rbxts", "tv", "ts").tv
local part = TS.import(script, game:GetService("ReplicatedStorage"), "include", "node_modules", "@rbxts", "tv", "ts", "part").part
print(tv, part)
return nil
