-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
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
		expect(#values).to.equal(3)
		local first = Example.new(10)
		expect(first.other).to.equal(10)
		expect(first.value).to.equal(3)
		local second = Example.new()
		expect(second.other).to.equal(2)
		expect(second.value).to.equal(1)
		expect(#values).to.equal(0)
	end
end
return {
	test = test,
}
