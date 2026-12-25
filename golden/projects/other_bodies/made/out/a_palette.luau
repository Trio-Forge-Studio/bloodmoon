-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local gap = TS.import(script, script.Parent, "gap").gap
-- The body is checked with this file, and not with the first that asks what the function returns.
local makeDark = function()
	local steps = { 40, 90 }
	return {
		step = if gap == nil then steps[1] else 90,
	}
end
return {
	makeDark = makeDark,
}
