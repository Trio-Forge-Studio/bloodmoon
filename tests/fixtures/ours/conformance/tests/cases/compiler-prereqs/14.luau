-- Compiled with roblox-ts v3.0.0-dev-d850993
local values = { 1, 2, 3, 4 }
local function read(enabled)
	local _success, _left, _value = pcall(function()
		if enabled then
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			-- ▼ Array.pop ▼
			local _length_1 = #values
			local _result_1 = values[_length_1]
			values[_length_1] = nil
			-- ▲ Array.pop ▲
			return true, table.pack(_result, _result_1)
		end
		-- ▼ Array.pop ▼
		local _length = #values
		local _result = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		error(_result)
	end)
	if not _success then
		local error_1 = _left
		-- ▼ Array.pop ▼
		local _length = #values
		local _result = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		return error_1, _result
	elseif _left then
		return unpack(_value, 1, _value.n)
	end
end
print({ read(true) })
print({ read(false) })
return nil
