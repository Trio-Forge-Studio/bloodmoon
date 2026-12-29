-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local arr = { 3, 1, 2 }
		local original = arr
		local _exp = arr
		TS.sort(_exp, function(a, b)
			arr = { 42 }
			return a < b
		end)
		local sorted = _exp
		expect(sorted).to.equal(original)
		expect(sorted[1]).to.equal(1)
		expect(sorted[2]).to.equal(2)
		expect(sorted[3]).to.equal(3)
	end
end
return {
	test = test,
}
