-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local exports = {}
-- Beside `export * from` the module that has it, the name stays the one that is written here.
local _state = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "state")
for _k, _v in TS.import(script, game:GetService("ReplicatedStorage"), "TS", "state") or {} do
	exports[_k] = _v
end
exports.count = _state.count
return exports
