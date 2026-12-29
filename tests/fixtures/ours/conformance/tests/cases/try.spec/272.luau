-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local ranFinally = false
		pcall(function()
			local _success, _error = pcall(function()
				error("try error", 0)
			end)
			local _thrown
			if not _success then
				_success, _error = xpcall(function()
					error("catch error", 0)
				end, TS.keep)
				_thrown = not _success and TS.kept(_error)
			end
			ranFinally = true
			if not _success then
				error(TS.rethrown(_error, _thrown), 0)
			end
		end)
		expect(ranFinally).to.equal(true)
	end
end
return {
	test = test,
}
