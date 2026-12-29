-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
local C = TS.import(script, script.Parent, "lib").C
local c = C.new()
exports.C = TS.import(script, script.Parent, "lib").C
for _k, _v in TS.import(script, script.Parent, "view") or {} do
	exports[_k] = _v
end
exports.c = c
return exports
