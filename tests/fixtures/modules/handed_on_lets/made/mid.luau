-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local exports = {}
-- What is imported and exported again reaches the files that ask here.
local _state = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "state")
local held = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "once").default
local _state_1 = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "state")
local add = _state_1.add
add()
local default = _state_1.count
add()
for _k, _v in TS.import(script, game:GetService("ReplicatedStorage"), "TS", "more") or {} do
	exports[_k] = _v
end
exports.default = default
exports.count = _state_1.count
exports.other = _state_1.count
exports.name = _state_1.name
exports.length = _state_1.size
exports.step = _state.default
exports.held = held
return exports
