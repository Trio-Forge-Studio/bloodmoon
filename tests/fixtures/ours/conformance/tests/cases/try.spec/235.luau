-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local array = {}
		pcall(function()
			local condition = true
			local _success, _error = pcall(function()
				table.insert(array, 1)
				if condition then
					error("error")
				end
				table.insert(array, 999)
			end)
			if not _success then
				_success, _error = pcall(function()
					table.insert(array, 2)
				end)
			end
			table.insert(array, 3)
			if not _success then
				error(_error, 0)
			end
		end)
		expect(array[1]).to.equal(1)
		expect(array[2]).to.equal(2)
		expect(array[3]).to.equal(3)
	end
end
return {
	test = test,
}
