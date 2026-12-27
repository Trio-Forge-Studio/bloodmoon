-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The overloads of a default export that has no name.
local function default(value, other)
	local _result
	if type(value) == "number" then
		_result = `{value}`
	else
		local _condition = other
		if _condition == nil then
			_condition = 0
		end
		_result = #value + _condition
	end
	return _result
end
return {
	default = default,
}
