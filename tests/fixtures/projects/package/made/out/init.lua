-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
local Maid = TS.import(script, TS.getModule(script, "@rbxts", "maid").Maid).default
local round = TS.import(script, TS.getModule(script, "@rbxts", "shapes").out).round
local deep = TS.import(script, TS.getModule(script, "@rbxts", "shapes").out.deep).deep
local thing = TS.import(script, TS.getModule(script, "@other", "thing")).thing
local part = TS.import(script, script, "inner", "part").part
local maid = Maid.new()
print(round(1), deep, thing, part)
for _k, _v in TS.import(script, script, "inner", "part") or {} do
	exports[_k] = _v
end
exports.maid = maid
return exports
