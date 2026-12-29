-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local values = { 1, 2, 3, 4 }
local function read(enabled)
	local _exitType, _returns = TS.try(function()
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
			return TS.TRY_RETURN, table.pack(_result, _result_1)
		end
		-- ▼ Array.pop ▼
		local _length = #values
		local _result = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		error(_result)
	end, function(error_1)
		-- ▼ Array.pop ▼
		local _length = #values
		local _result = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		return TS.TRY_RETURN, table.pack(error_1, _result)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
print({ read(true) })
print({ read(false) })
return nil
