-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local events = {}
		local function run()
			local _success, _left = pcall(function()
				table.insert(events, "try")
				return true
			end)
			table.insert(events, "finally")
			if not _success then
				error(_left, 0)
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
