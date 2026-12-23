-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(script.Parent.lib.RuntimeLib)
local deep = TS.import(script, script, "deep").deep
local sibling = TS.import(script, script, "sibling").sibling
local round = TS.import(script, script.Parent, "lib", "node_modules", "@rbxts", "shapes", "out").round
print(round(1))
return {
	deep = deep,
	sibling = sibling,
}
