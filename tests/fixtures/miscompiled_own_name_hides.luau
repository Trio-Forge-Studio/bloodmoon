-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `_exp` and `_result` are names of the program, and Bloodmoon needs variables of its own in the same place: those have a number
-- then. roblox-ts gives them these names, and hides the program's, in the body of a loop without braces and for a function that the
-- program declares.
local list = { 4 }
local given = function()
	return list
end
print(pcall(function()
	for _, _exp in { 1, 2 } do
		local _exp_1 = given()
		_exp_1[1] = bit32.lshift(_exp_1[1], _exp)
	end
	return list[1]
end))
print(pcall(function()
	list[1] = 4
	for _, other in { 1, 2 } do
		local _exp = given()
		_exp[1] = bit32.lshift(_exp[1], other)
	end
	return list[1]
end))
print(pcall(function()
	local function _result()
		return 7
	end
	local _exp = { 1, 2 }
	local _arg0 = function(all, n)
		return all + n * _result()
	end
	-- ▼ ReadonlyArray.reduce ▼
	local _result_1 = 0
	for _i = 1, #_exp do
		_result_1 = _arg0(_result_1, _exp[_i], _i - 1, _exp)
	end
	-- ▲ ReadonlyArray.reduce ▲
	local sum = _result_1
	return sum + _result()
end))
return nil
