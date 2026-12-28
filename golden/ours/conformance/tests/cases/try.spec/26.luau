-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			local exception
			TS.try(function()
				error("bar", 0)
			end, function(e)
				exception = e
			end)
			return exception
		end
		expect(foo()).to.be.a("string")
		expect((string.find(tostring((foo())), "bar"))).to.be.ok()
	end
end
return {
	test = test,
}
