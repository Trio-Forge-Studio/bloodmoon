-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local array = {}
		TS.try(function()
			local condition = true
			TS.try(function()
				table.insert(array, 1)
				if condition then
					error("error", 0)
				end
				table.insert(array, 999)
			end, function()
				table.insert(array, 2)
			end, function()
				table.insert(array, 3)
			end)
		end, function() end)
		expect(array[1]).to.equal(1)
		expect(array[2]).to.equal(2)
		expect(array[3]).to.equal(3)
	end
end
return {
	test = test,
}
