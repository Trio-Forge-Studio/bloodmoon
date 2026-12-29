-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local _first_one = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "first-one")
local first = _first_one.first
local start = _first_one.start
local second = 2
local both = function()
	return { first(), start }
end
return {
	second = second,
	both = both,
}
