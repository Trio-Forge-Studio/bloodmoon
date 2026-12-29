-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function tryErrorReturn()
			local _success, _error = pcall(function()
				error("try error", 0)
			end)
			return true
		end
		expect(tryErrorReturn()).to.equal(true)
		local function catchErrorReturn()
			local _success, _error = pcall(function()
				error("try error", 0)
			end)
			if not _success then
				_success, _error = pcall(function()
					error("catch error", 0)
				end)
			end
			return true
		end
		expect(catchErrorReturn()).to.equal(true)
		local function tryErrorBreak()
			for i = 0, 9 do
				local _success, _error = pcall(function()
					error("try error", 0)
				end)
				break
			end
			return true
		end
		expect(tryErrorBreak()).to.equal(true)
		local function catchErrorBreak()
			for i = 0, 0 do
				local _success, _error = pcall(function()
					error("try error", 0)
				end)
				if not _success then
					_success, _error = pcall(function()
						error("catch error", 0)
					end)
				end
				break
			end
			return true
		end
		expect(catchErrorBreak()).to.equal(true)
		local function tryErrorContinue()
			for i = 0, 0 do
				local _success, _error = pcall(function()
					error("try error", 0)
				end)
				continue
			end
			return true
		end
		expect(tryErrorContinue()).to.equal(true)
		local function catchErrorContinue()
			for i = 0, 0 do
				local _success, _error = pcall(function()
					error("try error", 0)
				end)
				if not _success then
					_success, _error = pcall(function()
						error("catch error", 0)
					end)
				end
				continue
			end
			return true
		end
		expect(catchErrorContinue()).to.equal(true)
	end
end
return {
	test = test,
}
