-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local empty = function() end
		expect(typeof((empty()))).to.equal("nil")
		expect(type((empty())) == "nil").to.equal(true)
		expect(table.concat({ 1, 2 }, if (empty()) == nil then "," else (empty()))).to.equal("1, 2")
	end
end
return {
	test = test,
}
