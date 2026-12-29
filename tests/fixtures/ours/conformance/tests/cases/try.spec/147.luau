-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			local _success, _left, _value = pcall(function()
				local _success_1, _left_1, _value_1 = pcall(function()
					return true, "foo"
				end)
				if _success_1 and _left_1 then
					return true, _value_1
				end
			end)
			if _success and _left then
				return _value
			end
		end
		expect(foo()).to.be.a("string")
	end
end
return {
	test = test,
}
