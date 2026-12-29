-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			local _success, _left, _value = pcall(function()
				return true, "foo"
			end)
			if _success and _left then
				return _value
			end
		end
		expect(foo()).to.equal("foo")
	end
end
return {
	test = test,
}
