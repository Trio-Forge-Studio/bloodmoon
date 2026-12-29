-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local _limits = TS.import(script, game:GetService("ReplicatedStorage"), "common", "limits")
local HIGH = _limits.HIGH
local LOW = _limits.LOW
local function clampTo(value)
	return math.clamp(value, LOW, HIGH)
end
return {
	clampTo = clampTo,
}
