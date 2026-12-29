-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			local _success, _error = pcall(function()
				error("bar")
			end)
			if not _success then
				error(_error, 0)
			end
		end
		expect(function()
			return foo()
		end).to.throw("bar")
	end
end
return {
	test = test,
}
