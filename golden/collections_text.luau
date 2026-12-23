-- Compiled with roblox-ts v3.0.0-dev-d850993
local i = 0
print(if 0 < #text then string.sub(text, 1, 1) else nil, if 1 < #text then string.sub(text, 2, 2) else nil, if index >= 0 and index % 1 == 0 and index < #text then string.sub(text, index + 1, index + 1) else nil, if i >= 0 and i % 1 == 0 and i < #text then string.sub(text, i + 1, i + 1) else nil, if i + 1 >= 0 and (i + 1) % 1 == 0 and i + 1 < #text then string.sub(text, i + 2, i + 2) else nil, if i - 1 >= 0 and (i - 1) % 1 == 0 and i - 1 < #text then string.sub(text, i, i) else nil, if index * 2 >= 0 and index * 2 % 1 == 0 and index * 2 < #text then string.sub(text, index * 2 + 1, index * 2 + 1) else nil)
local _original = i
i += 1
local _exp = if _original >= 0 and _original % 1 == 0 and _original < #text then string.sub(text, _original + 1, _original + 1) else nil
i += 1
print(nil, nil, _exp, if i >= 0 and i % 1 == 0 and i < #text then string.sub(text, i + 1, i + 1) else nil)
local _exp_1 = find()
local _exp_2 = if 0 < #_exp_1 then string.sub(_exp_1, 1, 1) else nil
local _exp_3 = find()
local _arg0 = where()
local _exp_4 = if _arg0 >= 0 and _arg0 % 1 == 0 and _arg0 < #_exp_3 then string.sub(_exp_3, _arg0 + 1, _arg0 + 1) else nil
local _arg0_1 = where()
local _exp_5 = if _arg0_1 >= 0 and _arg0_1 % 1 == 0 and _arg0_1 < #text then string.sub(text, _arg0_1 + 1, _arg0_1 + 1) else nil
local _exp_6 = find()
local _original_1 = i
i += 1
print(_exp_2, _exp_4, _exp_5, if _original_1 >= 0 and _original_1 % 1 == 0 and _original_1 < #_exp_6 then string.sub(_exp_6, _original_1 + 1, _original_1 + 1) else nil)
local _result = maybe
if _result ~= nil then
	_result = if 0 < #_result then string.sub(_result, 1, 1) else nil
end
local _result_1 = maybe
if _result_1 ~= nil then
	_result_1 = if i >= 0 and i % 1 == 0 and i < #_result_1 then string.sub(_result_1, i + 1, i + 1) else nil
end
local _result_2 = maybe
if _result_2 ~= nil then
	local _arg0_2 = where()
	_result_2 = if _arg0_2 >= 0 and _arg0_2 % 1 == 0 and _arg0_2 < #_result_2 then string.sub(_result_2, _arg0_2 + 1, _arg0_2 + 1) else nil
end
print(_result, _result_1, _result_2, if 1 < #maybe then string.sub(maybe, 2, 2) else nil)
local _result_3 = sets.some
if _result_3 ~= nil then
	_result_3[1] = true
	_result_3 = _result_3
end
local _result_4 = sets.some
if _result_4 ~= nil then
	_result_4[1] = true
	_result_4 = _result_4
	if _result_4 ~= nil then
		_result_4[2] = true
		_result_4 = _result_4
	end
end
local _result_5 = sets.deep
if _result_5 ~= nil then
	_result_5 = _result_5.set
	if _result_5 ~= nil then
		_result_5[3] = true
		_result_5 = _result_5
	end
end
local _result_6 = sets.deep
if _result_6 ~= nil then
	_result_6 = _result_6.set
	if _result_6 ~= nil then
		_result_6[3] = true
		_result_6[4] = true
		-- ▼ ReadonlySet.size ▼
		local _size = 0
		for _ in _result_6 do
			_size += 1
		end
		-- ▲ ReadonlySet.size ▲
		_result_6 = _size
	end
end
print(_result_3, _result_4, _result_5, _result_6)
local _exp_7 = if 0 < #text then string.sub(text, 1, 1) else nil
local _index = tonumber(digits)
local _exp_8 = if _index ~= nil and (digits == "0" or string.match(digits, "^[1-9]%d*$") ~= nil) and _index >= 0 and _index % 1 == 0 and _index < #text then string.sub(text, _index + 1, _index + 1) else nil
local _index_1 = tonumber(either)
print(_exp_7, _exp_8, if _index_1 ~= nil and (type(either) == "number" or (either == "0" or string.match(either, "^[1-9]%d*$") ~= nil)) and _index_1 >= 0 and _index_1 % 1 == 0 and _index_1 < #text then string.sub(text, _index_1 + 1, _index_1 + 1) else nil)
print(if #text - 1 >= 0 and (#text - 1) % 1 == 0 and #text - 1 < #text then string.sub(text, #text, #text) else nil)
local first = if 0 < #text then string.sub(text, 1, 1) else nil
if first == "a" or (if i >= 0 and i % 1 == 0 and i < #text then string.sub(text, i + 1, i + 1) else nil) ~= nil then
	print(first)
end
local function last(of)
	return if #of - 1 >= 0 and (#of - 1) % 1 == 0 and #of - 1 < #of then string.sub(of, #of, #of) else nil
end
last(text)
local _ = if index >= 0 and index % 1 == 0 and index < #text then string.sub(text, index + 1, index + 1) else nil
local _exp_9 = find()
local _1 = if 0 < #_exp_9 then string.sub(_exp_9, 1, 1) else nil
find()
local _2 = nil
print(words["0" + 1], two["1" + 1], two[digits + 1])
return nil
