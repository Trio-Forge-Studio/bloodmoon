-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `join` without a text puts a comma between the entries, as in JavaScript.
local numbers = { 2, 3 }
local texts = { "a", "b", "c" }
local _exp = table.concat(numbers, ", ")
local _exp_1 = table.concat(texts, ", ")
local _exp_2 = { true, false }
-- ▼ ReadonlyArray.join ▼
local _result = table.create(#_exp_2)
for _k, _v in _exp_2 do
	_result[_k] = tostring(_v)
end
-- ▲ ReadonlyArray.join ▲
print(_exp, _exp_1, table.concat(_result, ", "), table.concat({ 1 }, ", "), table.concat({}, ", "))
-- A text that is given stays.
print(table.concat(numbers, ", "), table.concat(numbers, ""), table.concat(texts, "-"))
local function between(separator, optional)
	return { table.concat(numbers, if separator == nil then ", " else separator), table.concat(texts, if optional == nil then ", " else optional) }
end
local first, second = between(nil), between("+", "")
print(first[1], first[2])
print(second[1], second[2])
local asked = 0
local function separator()
	asked += 1
	return if asked == 1 then nil else "/"
end
local _arg0 = (separator())
local _exp_3 = table.concat(numbers, if _arg0 == nil then ", " else _arg0)
local _arg0_1 = (separator())
print(_exp_3, table.concat(numbers, if _arg0_1 == nil then ", " else _arg0_1), asked)
local bar = { "|" }
local unsaid = {}
local _spread0 = unpack(bar)
local _exp_4 = table.concat(numbers, if _spread0 == nil then ", " else _spread0)
local _spread0_1 = unpack(unsaid)
print(_exp_4, table.concat(numbers, if _spread0_1 == nil then ", " else _spread0_1))
local function generic(list)
	return table.concat(list, ", ")
end
local function entries(list)
	-- ▼ ReadonlyArray.join ▼
	local _result_1 = table.create(#list)
	for _k, _v in list do
		_result_1[_k] = tostring(_v)
	end
	-- ▲ ReadonlyArray.join ▲
	return table.concat(_result_1, ", ")
end
local function either(list)
	-- ▼ ReadonlyArray.join ▼
	local _result_1 = table.create(#list)
	for _k, _v in list do
		_result_1[_k] = tostring(_v)
	end
	-- ▲ ReadonlyArray.join ▲
	return table.concat(_result_1, ", ")
end
local function byParameter(separator)
	return table.concat(numbers, if separator == nil then ", " else separator)
end
local fixed = numbers
local pair = { "x", 1 }
print(generic(texts), entries({ true, false }), entries(numbers))
print(either(texts), either(numbers), either({ true }))
print(byParameter(nil), byParameter(";"), table.concat(fixed, ", "), table.concat(pair, ", "))
local function maybe(list, other)
	local _result_1 = list
	if _result_1 ~= nil then
		_result_1 = table.concat(_result_1, ", ")
	end
	local _result_2 = other
	if _result_2 ~= nil then
		_result_2 = table.concat(_result_2, ", ")
	end
	return { _result_1, _result_2 }
end
local _binding = maybe(texts, numbers)
local left = _binding[1]
local right = _binding[2]
local _binding_1 = maybe(nil, nil)
local missing = _binding_1[1]
print(left, right, missing)
print(table.concat(numbers, ", "), `{table.concat(texts, ", ")}`, `list: {table.concat(numbers, ", ")}`)
print(#string.split(table.concat(numbers, ", "), ","), table.concat(string.split("x,y", ","), ", ") == "x,y")
return nil
