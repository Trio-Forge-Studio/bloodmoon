-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Crate = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "moods").Crate
-- No guard, and nothing that has one.
print(Crate.new("angry"):open())
