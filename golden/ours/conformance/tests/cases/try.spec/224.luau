-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			TS.try(function()
				error("bar", 0)
			end, nil, function() end)
		end
		expect(function()
			return foo()
		end).to.throw("bar")
	end
end
return {
	test = test,
}
