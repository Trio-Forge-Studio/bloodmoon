-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
-- By the modules that pass a module on under a name.
local t = TS.import(script, script.Parent, "deep")
local made = function()
	return t.shapes.make()
end
local sized = function()
	return t.shapes.size()
end
local kind = function()
	return t.shapes.Shape
end
local rest = function()
	return t.shapes.other()
end
return {
	made = made,
	sized = sized,
	kind = kind,
	rest = rest,
}
