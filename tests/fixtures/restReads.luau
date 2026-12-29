-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Past its fixed items a LuaTuple only has its number index, which knows every item.
local function caught(callback)
	local result = { pcall(callback) }
	if result[1] == false then
		return result[2]
	end
	return "ran"
end
local function second(values)
	local _condition = values[2]
	if _condition == nil then
		_condition = 0
	end
	return _condition + 1
end
return {
	caught = caught,
	second = second,
}
