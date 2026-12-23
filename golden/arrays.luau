-- Compiled with roblox-ts v3.0.0
local xs = { 3, 1, 2 }
local ys = { "a", "b" }
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#xs)
local _callback = function(v)
	return v * 2
end
for _k, _v in xs do
	_newValue[_k] = _callback(_v, _k - 1, xs)
end
-- ▲ ReadonlyArray.map ▲
local doubled = _newValue
-- ▼ ReadonlyArray.map ▼
local _newValue_1 = table.create(#xs)
local _callback_1 = function(v, i)
	return `{i}:{v}`
end
for _k, _v in xs do
	_newValue_1[_k] = _callback_1(_v, _k - 1, xs)
end
-- ▲ ReadonlyArray.map ▲
-- ▼ ReadonlyArray.filter ▼
local _newValue_2 = {}
local _callback_2 = function(s)
	return s ~= "x"
end
local _length = 0
for _k, _v in _newValue_1 do
	if _callback_2(_v, _k - 1, _newValue_1) == true then
		_length += 1
		_newValue_2[_length] = _v
	end
end
-- ▲ ReadonlyArray.filter ▲
local names = _newValue_2
-- ▼ ReadonlyArray.reduce ▼
if #xs == 0 then
	error("Attempted to call `ReadonlyArray.reduce()` on an empty array without an initialValue.")
end
local _result = xs[1]
local _callback_3 = function(a, b)
	return a + b
end
for _i = 2, #xs do
	_result = _callback_3(_result, xs[_i], _i - 1, xs)
end
-- ▲ ReadonlyArray.reduce ▲
local sum = _result
-- ▼ ReadonlyArray.reduce ▼
local _result_1 = 0
local _callback_4 = function(a, b)
	return a + b
end
for _i = 1, #xs do
	_result_1 = _callback_4(_result_1, xs[_i], _i - 1, xs)
end
-- ▲ ReadonlyArray.reduce ▲
local sum2 = _result_1
-- ▼ ReadonlyArray.find ▼
local _callback_5 = function(v)
	return v > 1
end
local _result_2
for _i, _v in xs do
	if _callback_5(_v, _i - 1, xs) == true then
		_result_2 = _v
		break
	end
end
-- ▲ ReadonlyArray.find ▲
local found = _result_2
-- ▼ ReadonlyArray.findIndex ▼
local _callback_6 = function(v)
	return v > 1
end
local _result_3 = -1
for _i, _v in xs do
	if _callback_6(_v, _i - 1, xs) == true then
		_result_3 = _i - 1
		break
	end
end
-- ▲ ReadonlyArray.findIndex ▲
local at = _result_3
-- ▼ ReadonlyArray.forEach ▼
local _callback_7 = function(v)
	return print(v)
end
for _k, _v in xs do
	_callback_7(_v, _k - 1, xs)
end
-- ▲ ReadonlyArray.forEach ▲
-- ▼ ReadonlyArray.forEach ▼
local _callback_8 = function(v, i)
	print(v, i)
end
for _k, _v in xs do
	_callback_8(_v, _k - 1, xs)
end
-- ▲ ReadonlyArray.forEach ▲
-- ▼ ReadonlyArray.some ▼
local _result_4 = false
local _callback_9 = function(v)
	return v > 2
end
for _k, _v in xs do
	if _callback_9(_v, _k - 1, xs) then
		_result_4 = true
		break
	end
end
-- ▲ ReadonlyArray.some ▲
local _condition = _result_4
if _condition then
	-- ▼ ReadonlyArray.every ▼
	local _result_5 = true
	local _callback_10 = function(v)
		return v > 0
	end
	for _k, _v in xs do
		if not _callback_10(_v, _k - 1, xs) then
			_result_5 = false
			break
		end
	end
	-- ▲ ReadonlyArray.every ▲
	_condition = _result_5
end
if _condition then
	print("ok")
end
table.insert(xs, 4)
-- ▼ Array.push ▼
table.insert(xs, 5)
table.insert(xs, 6)
-- ▲ Array.push ▲
table.insert(xs, 7)
local len = #xs
-- ▼ Array.pop ▼
local _length_1 = #xs
local _result_5 = xs[_length_1]
xs[_length_1] = nil
-- ▲ Array.pop ▲
local last = _result_5
xs[#xs] = nil
local first = table.remove(xs, 1)
table.insert(xs, 1, 1)
table.insert(xs, 2, 9)
local gone = table.remove(xs, 1)
-- ▼ Array.unorderedRemove ▼
local _length_2 = #xs
local _value = xs[2]
if _value ~= nil then
	xs[2] = xs[_length_2]
	xs[_length_2] = nil
end
-- ▲ Array.unorderedRemove ▲
local _arg0 = len - 1
-- ▼ Array.unorderedRemove ▼
local _index = _arg0 + 1
local _length_3 = #xs
local _value_1 = xs[_index]
if _value_1 ~= nil then
	xs[_index] = xs[_length_3]
	xs[_length_3] = nil
end
-- ▲ Array.unorderedRemove ▲
local swapped = _value_1
table.sort(xs, function(a, b)
	return a < b
end)
table.sort(xs)
local sorted = xs
local has = table.find(ys, "a") ~= nil
local idx = (table.find(ys, "b") or 0) - 1 + 1
local idx2 = (table.find(xs, 2, 2) or 0) - 1
local _exp = table.concat(ys, ", ")
local _exp_1 = table.concat(ys, "-")
local _exp_2 = { true, false }
-- ▼ ReadonlyArray.join ▼
local _result_6 = table.create(#_exp_2)
for _k, _v in _exp_2 do
	_result_6[_k] = tostring(_v)
end
-- ▲ ReadonlyArray.join ▲
print(_exp, _exp_1, table.concat(_result_6, ", "))
print(#xs == 0, #xs - 1, xs[#xs])
-- ▼ ReadonlyArray.mapFiltered ▼
local _newValue_3 = {}
local _callback_10 = function(v)
	return if v > 1 then v else nil
end
local _length_4 = 0
for _k, _v in xs do
	local _result_7 = _callback_10(_v, _k - 1, xs)
	if _result_7 ~= nil then
		_length_4 += 1
		_newValue_3[_length_4] = _result_7
	end
end
-- ▲ ReadonlyArray.mapFiltered ▲
local mf = _newValue_3
local _exp_3 = { 1, nil, 2 }
-- ▼ ReadonlyArray.filterUndefined ▼
local _length_5 = 0
for _i in _exp_3 do
	if _i > _length_5 then
		_length_5 = _i
	end
end
local _result_7 = {}
local _resultLength = 0
for _i = 1, _length_5 do
	local _v = _exp_3[_i]
	if _v ~= nil then
		_resultLength += 1
		_result_7[_resultLength] = _v
	end
end
-- ▲ ReadonlyArray.filterUndefined ▲
local fu = _result_7
local _array = {}
local _length_6 = #_array
table.move(xs, 1, #xs, _length_6 + 1, _array)
local sp = _array
local _array_1 = { 0 }
local _length_7 = #_array_1
local _xsLength = #xs
table.move(xs, 1, _xsLength, _length_7 + 1, _array_1)
_length_7 += _xsLength
_array_1[_length_7 + 1] = 1
local _spLength = #sp
table.move(sp, 1, _spLength, _length_7 + 2, _array_1)
_length_7 += _spLength
_array_1[_length_7 + 2] = 2
_array_1[_length_7 + 3] = 3
local sp2 = _array_1
local _object = table.clone({
	a = 1,
})
setmetatable(_object, nil)
_object.b = 2
local ob = _object
local _object_1 = {
	c = 1,
}
for _k, _v in ob do
	_object_1[_k] = _v
end
_object_1.d = 3
local ob2 = _object_1
table.clear(xs)
local str = "hello"
print(#str, string.upper(str), string.sub(str, 1, 2), string.rep(str, 3), string.format("%d", 3), string.split(str, "l"))
print(doubled, names, sum, sum2, found, at, last, first, gone, swapped, sorted, has, idx, idx2, mf, fu, sp2, ob2)
print(7 // 2, math.floor(2.5), math.max(1, 2))
return nil
