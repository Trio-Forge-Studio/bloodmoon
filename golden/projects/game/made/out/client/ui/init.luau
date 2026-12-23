-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local part = TS.import(script, script, "part").part
local other = TS.import(script, script.Parent, "other").other
local view = part .. other
return {
	view = view,
}
