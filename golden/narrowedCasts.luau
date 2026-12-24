-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A test leaves `current` with "None" alone, and a cast still sees a string.
local function pick(current, items)
	local _result
	if current ~= "None" then
		_result = { current }
	else
		local _arg0 = function(item)
			return current == item
		end
		-- ▼ ReadonlyArray.filter ▼
		local _newValue = {}
		local _length = 0
		for _k, _v in items do
			if _arg0(_v, _k - 1, items) == true then
				_length += 1
				_newValue[_length] = _v
			end
		end
		-- ▲ ReadonlyArray.filter ▲
		_result = _newValue
	end
	return _result
end
local function level(at)
	if at ~= 1 then
		return at
	end
	return at + 1
end
local function flag(on)
	return on == false
end
return {
	pick = pick,
	level = level,
	flag = flag,
}
