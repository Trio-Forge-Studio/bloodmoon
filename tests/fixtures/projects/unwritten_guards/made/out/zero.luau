-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
-- Asks for them once they were checked.
local size = TS.import(script, script.Parent).size
local _tests = TS.import(script, script.Parent, "tests")
local isText = _tests.isText
local Tester = _tests.Tester
local _through = TS.import(script, script.Parent, "through")
local isLong = _through.isLong
local made = _through.made
local function last(value)
	if isLong(value) then
		return value .. tostring(size(value))
	end
	if made(value) then
		return value
	end
	return value[1] + 1
end
local passed = {
	isText = isText,
	isLong = isLong,
	made = made,
	tester = Tester.new(),
}
return {
	last = last,
	passed = passed,
}
