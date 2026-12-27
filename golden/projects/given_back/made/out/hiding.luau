-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
local same = "other"
for _k, _v in TS.import(script, script.Parent, "hidden") or {} do
	exports[_k] = _v
end
exports.same = same
return exports
