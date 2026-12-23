-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local known = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "types").known
local sides = known.sides
return {
	sides = sides,
}
