-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
-- Two steps away.
local far = 1
local Space = {}
do
	local _container = Space
	local inner = 2
	_container.inner = inner
end
for _k, _v in TS.import(script, script.Parent, "deep") or {} do
	exports[_k] = _v
end
return exports
