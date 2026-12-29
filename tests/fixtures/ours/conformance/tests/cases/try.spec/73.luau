-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			local _success, _left, _value = pcall(function()
				return true, 1
			end)
			return 2
		end
		expect(foo()).to.equal(2)
	end
end
return {
	test = test,
}
