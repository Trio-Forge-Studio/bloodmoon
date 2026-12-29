-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local x = { 4, 2, 6, 2, 1 }
		table.sort(x)
		expect(x[1]).to.equal(1)
		expect(x[2]).to.equal(2)
		expect(x[3]).to.equal(2)
		expect(x[4]).to.equal(4)
		expect(x[5]).to.equal(6)
		TS.sort(x, function(a, b)
			return a < b
		end)
		expect(x).to.equal(x)
		expect(x[1]).to.equal(1)
		expect(x[2]).to.equal(2)
		expect(x[3]).to.equal(2)
		expect(x[4]).to.equal(4)
		expect(x[5]).to.equal(6)
		TS.sort(x, function(a, b)
			return a > b
		end)
		expect(x).to.equal(x)
		expect(x[1]).to.equal(6)
		expect(x[2]).to.equal(4)
		expect(x[3]).to.equal(2)
		expect(x[4]).to.equal(2)
		expect(x[5]).to.equal(1)
	end
end
return {
	test = test,
}
