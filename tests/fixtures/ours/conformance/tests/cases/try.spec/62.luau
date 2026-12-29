-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			local _success = pcall(function()
				error(nil)
			end)
			if not _success then
				return "foo"
			end
		end
		expect(foo()).to.equal("foo")
	end
end
return {
	test = test,
}
