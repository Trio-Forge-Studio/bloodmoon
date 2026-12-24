-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
for _k, _v in TS.import(script, script.Parent, "lib") or {} do
	exports[_k] = _v
end
local _lib = TS.import(script, script.Parent, "lib")
exports.Space = _lib.N
exports.other = _lib.value
exports.whole = TS.import(script, script.Parent, "lib")
return exports
