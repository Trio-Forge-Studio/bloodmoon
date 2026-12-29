-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			local exception
			local _success = pcall(function()
				error("bar", 0)
			end)
			if not _success then
				exception = "abc"
			end
			return exception
		end
		expect(foo()).to.equal("abc")
	end
end
return {
	test = test,
}
