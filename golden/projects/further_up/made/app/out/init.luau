-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local lib = TS.import(script, game:GetService("ReplicatedStorage"), "include", "node_modules", "@rbxts", "lib", "out").lib
local near = TS.import(script, game:GetService("ReplicatedStorage"), "include", "node_modules", "@rbxts", "near").near
print(lib, near)
return nil
