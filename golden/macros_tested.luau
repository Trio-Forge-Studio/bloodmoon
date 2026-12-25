-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A macro may be named without a call where it is only tested, when an intersection beside
-- `undefined` hides from roblox-ts that it is one.
local _result = maybe
if _result ~= nil then
	_result = _result.get
end
local _result_1 = maybe
if _result_1 ~= nil then
	_result_1 = _result_1.get
end
local _result_2 = maybe
if _result_2 ~= nil then
	_result_2 = _result_2.get
end
print(_result ~= nil, _result_1 == nil, not _result_2)
local _result_3 = maybe
if _result_3 ~= nil then
	_result_3 = _result_3.get
end
local _result_4 = maybe
if _result_4 ~= nil then
	_result_4 = _result_4.get
end
local _result_5 = maybe
if _result_5 ~= nil then
	_result_5 = _result_5.has
end
print(_result_3 ~= nil, typeof(_result_4), type(_result_5) == "function")
local _result_6 = inner.at
if _result_6 ~= nil then
	_result_6 = _result_6.get
end
local _result_7 = inner.deep
if _result_7 ~= nil then
	_result_7 = _result_7.at
	if _result_7 ~= nil then
		_result_7 = _result_7.has
	end
end
print(_result_6 ~= nil, _result_7 ~= nil)
local _result_8 = list
if _result_8 ~= nil then
	_result_8 = _result_8.push
end
print(_result_8 ~= nil)
print(either.has ~= nil)
return nil
