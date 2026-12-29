-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local _exp = { 4 }
		local _arg0 = function()
			error("Should not call the reducer function on a single-element array with no initialValue! [1]", 0)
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
		expect(_result).to.equal(4)
	end
end
return {
	test = test,
}
