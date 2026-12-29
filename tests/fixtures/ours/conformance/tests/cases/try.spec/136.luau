-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local values = {}
		local _success, _error = xpcall(function()
			table.insert(values, "A")
		end, TS.keep)
		local _thrown = not _success and TS.kept(_error)
		table.insert(values, "C")
		if not _success then
			error(TS.rethrown(_error, _thrown), 0)
		end
		expect(values[1]).to.equal("A")
		expect(values[2]).to.equal("C")
	end
end
return {
	test = test,
}
