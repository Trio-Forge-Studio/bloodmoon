-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			local _success, _error = xpcall(function() end, TS.keep)
			local _thrown = not _success and TS.kept(_error)
			error("bar", 0)
			if not _success then
				error(TS.rethrown(_error, _thrown), 0)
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
