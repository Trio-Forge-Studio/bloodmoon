-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local ranFinally = false
		TS.try(function()
			TS.try(function()
				error("try error", 0)
			end, function()
				error("catch error", 0)
			end, function()
				ranFinally = true
			end)
		end, function() end)
		expect(ranFinally).to.equal(true)
	end
end
return {
	test = test,
}
