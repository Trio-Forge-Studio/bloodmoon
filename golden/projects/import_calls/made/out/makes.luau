-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local Box = TS.import(script, script.Parent, "box")
local call = TS.import(script, script.Parent, "call")
local merged = TS.import(script, script.Parent, "merged")
local Space = TS.import(script, script.Parent, "space")
local names = TS.import(script, script.Parent, "names")
local boxed = function(value)
	return Box.new(value)
end
local shaped = function()
	return {
		sides = 3,
	}
end
local given = function()
	return {
		call = call,
		merged = merged,
		Space = Space,
		names = names,
	}
end
local inner = function()
	return 5
end
return {
	boxed = boxed,
	shaped = shaped,
	given = given,
	inner = inner,
}
