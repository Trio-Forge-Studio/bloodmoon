-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
-- Asks for guards of files that are checked after it.
local _tests = TS.import(script, script, "tests")
local isText = _tests.isText
local Tester = _tests.Tester
local isLong = TS.import(script, script, "through").isLong
local function size(value)
	return if isText(value) then value .. tostring(1) else value[1] + 1
end
local texts = function(all)
	-- ▼ ReadonlyArray.filter ▼
	local _newValue = {}
	local _length = 0
	for _k, _v in all do
		if isText(_v, _k - 1, all) == true then
			_length += 1
			_newValue[_length] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	return _newValue
end
local function longer(value)
	return if isLong(value) then value .. tostring(1) else #value
end
local tested = function(value)
	return if Tester.new():has(value) then value .. tostring(1) else value[1] + 1
end
return {
	size = size,
	longer = longer,
	texts = texts,
	tested = tested,
}
