-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `join` behind `?.` on a list of what is neither text nor a number.
local flags = { true, false }
local optional = pcall(function()
	local _result = flags
	if _result ~= nil then
		_result = table.concat(_result, ", ")
	end
	return _result
end)
print(optional)
-- ▼ ReadonlyArray.join ▼
local _result = table.create(#flags)
for _k, _v in flags do
	_result[_k] = tostring(_v)
end
-- ▲ ReadonlyArray.join ▲
local _exp = table.concat(_result, ", ")
local _result_1 = { 1, 2 }
if _result_1 ~= nil then
	_result_1 = table.concat(_result_1, ", ")
end
local _result_2 = { "a" }
if _result_2 ~= nil then
	_result_2 = table.concat(_result_2, ", ")
end
print(_exp, _result_1, _result_2)
return nil
