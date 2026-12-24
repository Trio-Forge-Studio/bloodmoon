-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
local _whole = TS.import(script, TS.getModule(script, "@rbxts", "whole"))
local deep = _whole.deep
local kind = _whole.kind
local makeRef = _whole.makeRef
local box = TS.import(script, script.Parent, "shapes", "own").box
local ref = makeRef(1)
local function use(value)
	return makeRef(value)
end
local below = deep()
exports.some = kind()
local refs = { makeRef("a") }
local own = box()
exports.use = use
exports.ref = ref
exports.below = below
exports.refs = refs
exports.own = own
return exports
