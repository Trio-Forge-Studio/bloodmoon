-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function tryErrorReturn()
			local _exitType, _returns = TS.try(function()
				error("try error", 0)
			end, nil, function()
				return TS.TRY_RETURN, table.pack(true)
			end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
			return false
		end
		expect(tryErrorReturn()).to.equal(true)
		local function catchErrorReturn()
			local _exitType, _returns = TS.try(function()
				error("try error", 0)
			end, function()
				error("catch error", 0)
			end, function()
				return TS.TRY_RETURN, table.pack(true)
			end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
			return false
		end
		expect(catchErrorReturn()).to.equal(true)
		local function tryErrorBreak()
			for i = 0, 9 do
				local _exitType, _returns = TS.try(function()
					error("try error", 0)
				end, nil, function()
					return TS.TRY_BREAK
				end)
				if _exitType then
					break
				end
				return false
			end
			return true
		end
		expect(tryErrorBreak()).to.equal(true)
		local function catchErrorBreak()
			for i = 0, 0 do
				local _exitType, _returns = TS.try(function()
					error("try error", 0)
				end, function()
					error("catch error", 0)
				end, function()
					return TS.TRY_BREAK
				end)
				if _exitType then
					break
				end
				return false
			end
			return true
		end
		expect(catchErrorBreak()).to.equal(true)
		local function tryErrorContinue()
			for i = 0, 0 do
				local _exitType, _returns = TS.try(function()
					error("try error", 0)
				end, nil, function()
					return TS.TRY_CONTINUE
				end)
				if _exitType then
					continue
				end
				return false
			end
			return true
		end
		expect(tryErrorContinue()).to.equal(true)
		local function catchErrorContinue()
			for i = 0, 0 do
				local _exitType, _returns = TS.try(function()
					error("try error", 0)
				end, function()
					error("catch error", 0)
				end, function()
					return TS.TRY_CONTINUE
				end)
				if _exitType then
					continue
				end
				return false
			end
			return true
		end
		expect(catchErrorContinue()).to.equal(true)
	end
end
return {
	test = test,
}
