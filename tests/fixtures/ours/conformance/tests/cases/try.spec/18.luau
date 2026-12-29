-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local x = 123
		pcall(function()
			x = 456
		end)
		expect(x).to.equal(456)
	end
end
return {
	test = test,
}
