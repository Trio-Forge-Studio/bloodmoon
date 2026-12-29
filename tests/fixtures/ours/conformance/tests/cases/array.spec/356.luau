-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local _array = {}
		local _length = #_array
		for _char in string.gmatch("😂😄😃😊😉😍", utf8.charpattern) do
			_length += 1
			_array[_length] = _char
		end
		local _arg0 = function(previous, current, index, arr)
			local _condition = previous
			if not (_condition ~= 0 and _condition == _condition and _condition) then
				_condition = index
			end
			return index + _condition
		end
		-- ▼ ReadonlyArray.reduce ▼
		local _result = nil
		for _i = 1, #_array do
			_result = _arg0(_result, _array[_i], _i - 1, _array)
		end
		-- ▲ ReadonlyArray.reduce ▲
		expect(_result).to.equal(16)
		local _exp = {}
		local _arg0_1 = function()
			error("Should not call the reducer function on an empty array! [1]", 0)
		end
		-- ▼ ReadonlyArray.reduce ▼
		local _result_1 = nil
		for _i = 1, #_exp do
			_result_1 = _arg0_1(_result_1, _exp[_i], _i - 1, _exp)
		end
		-- ▲ ReadonlyArray.reduce ▲
		expect(_result_1).to.equal(nil)
	end
end
return {
	test = test,
}
