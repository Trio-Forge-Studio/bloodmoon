-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local leaf = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "leaf").leaf
local twice = function(n)
	return leaf(n) * 2
end
local _binding = {
	left = "l",
	right = "r",
}
local left = _binding.left
local right = _binding.right
return {
	twice = twice,
	left = left,
	right = right,
}
