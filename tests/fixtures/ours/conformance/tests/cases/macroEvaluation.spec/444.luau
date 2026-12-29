-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect(table.concat({ 1, 2 }, ",")).to.equal("1, 2")
	end
end
return {
	test = test,
}
