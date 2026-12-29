-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local exports = {}
-- What is imported and exported again reaches the files that ask here.
local step = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "state").default
local held = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "once").default
local _state = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "state")
local add = _state.add
local count = _state.count
local name = _state.name
local size = _state.size
add()
local default = count
add()
for _k, _v in TS.import(script, game:GetService("ReplicatedStorage"), "TS", "more") or {} do
	exports[_k] = _v
end
exports.held = held
return exports
