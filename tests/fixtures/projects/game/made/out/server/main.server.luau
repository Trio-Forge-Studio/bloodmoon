-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local secret = TS.import(script, game:GetService("ServerScriptService"), "TS", "secret").secret
local bump = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "counter").bump
print(secret, bump())
