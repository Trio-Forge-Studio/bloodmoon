-- Compiled with roblox-ts v3.0.0-dev-d850993
local function numbers(list, at)
	local one = list[1]
	if one ~= 0 and one == one and one then
		print(one)
	end
	local _value = list[at + 1]
	if _value ~= 0 and _value == _value and _value then
		print("there")
	end
	local _condition = list[1]
	if _condition == nil then
		_condition = 0
	end
	local _condition_1 = list[2]
	if _condition_1 == nil then
		_condition_1 = 0
	end
	local sum = _condition + _condition_1
	local _value_1 = list[at + 1]
	local text = if _value_1 ~= 0 and _value_1 == _value_1 and _value_1 then "yes" else "no"
	for _, item in list do
		print(item + 1)
	end
	list[1] = 1
	local _index = at + 1
	if list[_index] == nil then
		list[_index] = 2
	end
	return sum, text
end
local function strings(held, map)
	local _value = held.a
	if _value ~= "" and _value then
		print(#held.a)
	end
	local _value_1 = map.b
	if _value_1 ~= 0 and _value_1 == _value_1 and _value_1 then
		print(map.c)
	end
	local d = held.d
	local e = held.e
	if e == nil then
		e = "e"
	end
	print(if d ~= "" and d then d else "", #e)
	local _condition = held.f
	if not (_condition ~= "" and _condition) then
		_condition = "none"
	end
	local f = _condition
	return f
end
local function taken(list, pair, rest)
	local a = list[1]
	local b = list[2]
	if b == nil then
		b = "b"
	end
	local c = table.move(list, 3, #list, 1, {})
	print(if a ~= "" and a then a else "", #b, #c)
	local d = pair[1]
	local e = pair[2]
	print(#d, e + 1)
	local f = rest[1]
	local g = rest[2]
	print(f + 1, if g ~= "" and g then g else "")
	local h
	local _binding = list
	h = _binding[1]
	if h ~= "" and h then
		print(#h)
	end
	return #pair[1] + rest[1]
end
local _exp = { 1, 2, 3 }
local _arg0 = function(v, i, all)
	return all[i + 1]
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp)
for _k, _v in _exp do
	_newValue[_k] = _arg0(_v, _k - 1, _exp)
end
-- ▲ ReadonlyArray.map ▲
local first = _newValue
local constant = { 1, 2 }
local whole = constant[1] + 1
return {
	numbers = numbers,
	strings = strings,
	taken = taken,
	first = first,
	whole = whole,
}
