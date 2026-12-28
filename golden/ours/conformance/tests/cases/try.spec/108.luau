-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			local exception
			TS.try(function()
				error("bar", 0)
			end, function()
				exception = "abc"
			end)
			return exception
		end
		expect(foo()).to.equal("abc")
	end
end
return {
	test = test,
}
