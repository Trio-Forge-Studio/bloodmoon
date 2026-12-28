-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect(function()
			local _exp = {}
			local _arg0 = function(previous, current, index, arr)
				return previous .. current
			end
			-- ▼ ReadonlyArray.reduce ▼
			if #_exp == 0 then
				error("Attempted to call `ReadonlyArray.reduce()` on an empty array without an initialValue.")
			end
			local _result = _exp[1]
			for _i = 2, #_exp do
				_result = _arg0(_result, _exp[_i], _i - 1, _exp)
			end
			-- ▲ ReadonlyArray.reduce ▲
			return _result
		end).to.throw()
		local _exp = {}
		local _arg0 = function(previous, current, index, arr)
			error("This should never run! [1]", 0)
		end
		-- ▼ ReadonlyArray.reduce ▼
		local _result = "a"
		for _i = 1, #_exp do
			_result = _arg0(_result, _exp[_i], _i - 1, _exp)
		end
		-- ▲ ReadonlyArray.reduce ▲
		expect(_result).to.equal("a")
	end
end
return {
	test = test,
}
