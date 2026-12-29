-- Compiled with roblox-ts v3.0.0-dev-d850993
local values = { 1, 2, 3 }
local Example
do
	Example = setmetatable({}, {
		__tostring = function()
			return "Example"
		end,
	})
	Example.__index = Example
	function Example.new(...)
		local self = setmetatable({}, Example)
		return self:constructor(...) or self
	end
	function Example:constructor(other)
		-- ▼ Array.pop ▼
		local _length = #values
		local _result = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		self.value = _result
		if other == nil then
			-- ▼ Array.pop ▼
			local _length_1 = #values
			local _result_1 = values[_length_1]
			values[_length_1] = nil
			-- ▲ Array.pop ▲
			other = _result_1
		end
		self.other = other
	end
end
print(Example.new(10), Example.new())
return nil
