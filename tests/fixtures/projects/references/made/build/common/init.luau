-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exports = {}
local grow = TS.import(script, game:GetService("ReplicatedStorage"), "natives", "grow").grow
local limits = TS.import(script, game:GetService("ReplicatedStorage"), "common", "limits")
exports.clampTo = TS.import(script, game:GetService("ReplicatedStorage"), "common", "clamp").clampTo
-- What everything here starts from.
local START = grow(1)
local Stage
do
	local _inverse = {}
	Stage = setmetatable({}, {
		__index = _inverse,
	})
	Stage.Early = 0
	_inverse[0] = "Early"
	Stage.Late = "late"
end
exports.limits = limits
exports.START = START
exports.Stage = Stage
return exports
