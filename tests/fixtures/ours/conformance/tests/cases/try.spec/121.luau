-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local values = {}
		local _success, _error = pcall(function()
			table.insert(values, "A")
			error("bar")
		end)
		if not _success then
			_success, _error = pcall(function()
				table.insert(values, "B")
			end)
		end
		table.insert(values, "C")
		if not _success then
			error(_error, 0)
		end
		expect(values[1]).to.equal("A")
		expect(values[2]).to.equal("B")
		expect(values[3]).to.equal("C")
	end
end
return {
	test = test,
}
