-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local _mid = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "mid")
local first = _mid.default
local default = first
return {
	count = _mid.count,
	size = _mid.length,
	name = _mid.name,
	first = first,
	default = default,
}
