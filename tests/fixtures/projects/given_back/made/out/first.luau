-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
-- Passes on all of what imports from it, and so gives it back its own exports. The Luau is compared and not run:
-- roblox-ts's runtime library stops at a circle.
for _k, _v in TS.import(script, script.Parent, "second") or {} do
	exports[_k] = _v
end
local _second = TS.import(script, script.Parent, "second")
exports.counted = _second.count
exports.named = _second.label
local own = 1
return exports
