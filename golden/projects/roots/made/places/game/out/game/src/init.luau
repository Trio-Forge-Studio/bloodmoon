-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local far = TS.import(script, script, "a", "deep", "far").far
local top = far[1]
local inner = far[1].value
return {
	top = top,
	inner = inner,
}
