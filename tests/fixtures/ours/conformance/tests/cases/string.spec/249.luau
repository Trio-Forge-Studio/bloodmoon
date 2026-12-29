-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local function getValue()
			error("receiver error", 0)
		end
		local function getIndex()
			calls += 1
			return 0
		end
		local success = pcall(function()
			local _exp = getValue()
			local _arg0 = getIndex()
			return if _arg0 >= 0 and _arg0 % 1 == 0 and _arg0 < #_exp then string.sub(_exp, _arg0 + 1, _arg0 + 1) else nil
		end)
		expect(success).to.equal(false)
		expect(calls).to.equal(0)
	end
end
return {
	test = test,
}
