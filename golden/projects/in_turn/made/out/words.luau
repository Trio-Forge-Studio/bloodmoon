-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local isSpace = TS.import(script, script.Parent, "spaces").isSpace
local starts = function(code)
	return not isSpace(code)
end
return {
	starts = starts,
}
