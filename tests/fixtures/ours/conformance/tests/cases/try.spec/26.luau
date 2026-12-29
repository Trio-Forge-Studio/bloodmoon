-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			local exception
			local _success, _error = pcall(function()
				error("bar", 0)
			end)
			if not _success then
				local e = _error
				exception = e
			end
			return exception
		end
		expect(foo()).to.be.a("string")
		expect((string.find(tostring((foo())), "bar"))).to.be.ok()
	end
end
return {
	test = test,
}
