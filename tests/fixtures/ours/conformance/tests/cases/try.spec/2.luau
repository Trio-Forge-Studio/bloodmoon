-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local events = {}
		local function run()
			local _success, _left = xpcall(function()
				table.insert(events, "try")
				return true
			end, TS.keep)
			local _thrown = not _success and TS.kept(_left)
			table.insert(events, "finally")
			if not _success then
				error(TS.rethrown(_left, _thrown), 0)
			elseif _left then
				return nil
			end
			table.insert(events, "after")
		end
		expect(run()).to.equal(nil)
		expect(table.concat(events, ",")).to.equal("try,finally")
	end
end
return {
	test = test,
}
