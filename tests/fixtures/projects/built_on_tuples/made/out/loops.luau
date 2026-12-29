-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local lines = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "lines").lines
local function all(more)
	local out = {}
	for _, line in lines() do
		table.insert(out, line)
	end
	return more[1] .. out[2]
end
return {
	all = all,
}
