-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
-- The other one has a `same` of its own, so this one is written.
local same = 1
local only = 2
for _k, _v in TS.import(script, script.Parent, "hiding") or {} do
	exports[_k] = _v
end
exports.same = same
return exports
