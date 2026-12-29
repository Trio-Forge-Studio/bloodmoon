-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function mockImplementation(implementation)
			return {
				implementation = implementation,
			}
		end
		local throwing = mockImplementation(function()
			error("rate-limited", 0)
		end)
		expect(function()
			return throwing:implementation()
		end).to.throw("rate-limited")
		local noop = mockImplementation(function() end)
		expect(function()
			return noop:implementation()
		end).never.to.throw()
	end
end
return {
	test = test,
}
