-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local values = {}
		TS.try(function()
			table.insert(values, "A")
			error("bar", 0)
		end, function()
			table.insert(values, "B")
		end, function()
			table.insert(values, "C")
		end)
		expect(values[1]).to.equal("A")
		expect(values[2]).to.equal("B")
		expect(values[3]).to.equal("C")
	end
end
return {
	test = test,
}
