-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _tests = TS.import(script, script.Parent, "tests")
local isText = _tests.isText
local make = _tests.make
local isLong = function(value)
	return isText(value)
end
local made = make(isText)
return {
	isLong = isLong,
	made = made,
}
