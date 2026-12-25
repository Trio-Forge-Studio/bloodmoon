-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What can be called has the members of `Function` in a comparison too, although it lists none.
local plain = function() end
local caller = plain
local function make(name)
	local _condition = name
	if _condition == nil then
		_condition = 1
	end
	return _condition
end
local maker = make
local all = { caller, maker, plain, function()
	return 1
end }
local first = caller
local second = maker
local third = caller
local fourth = plain
print(#all, first == all[1], second == all[2], third ~= nil, fourth ~= nil)
return nil
