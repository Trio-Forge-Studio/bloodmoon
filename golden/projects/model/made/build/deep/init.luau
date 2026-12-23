-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(script.Parent.Parent.lib.RuntimeLib)
local sibling = TS.import(script, script.Parent, "sibling").sibling
local lower = TS.import(script, script, "lower").lower
local deep = sibling + lower
return {
	deep = deep,
}
