-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local exports = {}
local _counter = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "counter")
local name = _counter.default
local bump = _counter.bump
local count = _counter.count
local by = _counter.step
local all = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "names")
local whole = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "whole")
local required = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "whole")
local star = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "whole")
local _kinds = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "kinds")
local Color = _kinds.Color
local Box = _kinds.Box
local twice = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util").twice
local leaf = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "leaf").leaf
TS.import(script, game:GetService("ReplicatedStorage"), "TS", "side")
local both = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "second.one").both
local named = {
	name = name,
}
local step = by
print(named.name, step, bump(), count, all.count, all.size, all.counter.count, all.default, all.again)
print(whole.a, required.b, star.b, twice(1), leaf(2), #both())
print(Color.Red, 2, Box.new(1).size, all.left)
local kind = "round"
print(kind)
local typed = "counter"
exports.renamed = by
exports.typed = typed
return exports
