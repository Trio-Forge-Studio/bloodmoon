-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local exports = {}
local _counter = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "counter")
exports.count = _counter.count
exports.size = _counter.step
exports.bump = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "counter").bump
for _k, _v in TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util") or {} do
	exports[_k] = _v
end
exports.counter = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "counter")
exports.default = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "counter").default
exports.again = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "counter").default
return exports
