-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
for _k, _v in TS.import(script, TS.getModule(script, "@rbxts", "shelf")) or {} do
	exports[_k] = _v
end
exports.quiet = TS.import(script, TS.getModule(script, "@rbxts", "quiet"))
return exports
