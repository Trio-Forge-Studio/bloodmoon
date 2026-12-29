-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local ranFinally = false
		pcall(function()
			local _success, _error = pcall(function()
				error("try error")
			end)
			if not _success then
				_success, _error = pcall(function()
					error("catch error")
				end)
			end
			ranFinally = true
			if not _success then
				error(_error, 0)
			end
		end)
		expect(ranFinally).to.equal(true)
	end
end
return {
	test = test,
}
