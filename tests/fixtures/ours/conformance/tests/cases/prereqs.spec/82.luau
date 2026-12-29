-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local calls = 0
		local iterator = (function()
			calls += 1
			if calls <= 2 then
				return calls, calls * 10
			end
			return 
		end)
		local iterators = { iterator }
		local rows = {}
		local index = 0
		-- ▼ Array.pop ▼
		local _length = #iterators
		local _result = iterators[_length]
		iterators[_length] = nil
		-- ▲ Array.pop ▲
		for _element, _element_1 in _result do
			local _original = index
			index += 1
			rows[_original + 1] = { _element, _element_1 }
		end
		expect(#iterators).to.equal(0)
		expect(index).to.equal(2)
		expect(rows[1][2]).to.equal(10)
		expect(rows[2][2]).to.equal(20)
	end
end
return {
	test = test,
}
