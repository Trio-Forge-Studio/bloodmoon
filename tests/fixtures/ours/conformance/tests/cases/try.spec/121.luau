-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local values = {}
		local _success, _error = pcall(function()
			table.insert(values, "A")
			error("bar", 0)
		end)
		local _thrown
		if not _success then
			_success, _error = xpcall(function()
				table.insert(values, "B")
			end, TS.keep)
			_thrown = not _success and TS.kept(_error)
		end
		table.insert(values, "C")
		if not _success then
			error(TS.rethrown(_error, _thrown), 0)
		end
		expect(values[1]).to.equal("A")
		expect(values[2]).to.equal("B")
		expect(values[3]).to.equal("C")
	end
end
return {
	test = test,
}
