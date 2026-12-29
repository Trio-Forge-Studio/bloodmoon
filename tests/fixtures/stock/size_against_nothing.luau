-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `size()` of a map or a set that is only asked whether anything is there: `next` tells it without counting.
local empty = {}
local full = {
	a = 1,
	b = 2,
}
local one = {
	a = true,
}
local read = full
local readSet = {}
local maybe = nil
-- ▼ ReadonlyMap.size ▼
local _size = 0
for _ in empty do
	_size += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_1 = 0
for _ in full do
	_size_1 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_2 = 0
for _ in empty do
	_size_2 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlySet.size ▼
local _size_3 = 0
for _ in one do
	_size_3 += 1
end
-- ▲ ReadonlySet.size ▲
-- ▼ ReadonlySet.size ▼
local _size_4 = 0
for _ in one do
	_size_4 += 1
end
-- ▲ ReadonlySet.size ▲
print("equal:", _size == 0, _size_1 == 0, 0 == _size_2, _size_3 ~= 0, 0 ~= _size_4)
-- ▼ ReadonlyMap.size ▼
local _size_5 = 0
for _ in empty do
	_size_5 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_6 = 0
for _ in full do
	_size_6 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_7 = 0
for _ in empty do
	_size_7 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlySet.size ▼
local _size_8 = 0
for _ in one do
	_size_8 += 1
end
-- ▲ ReadonlySet.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_9 = 0
for _ in full do
	_size_9 += 1
end
-- ▲ ReadonlyMap.size ▲
print("above:", _size_5 > 0, _size_6 > 0, 0 < _size_7, _size_8 >= 1, 1 <= _size_9)
-- ▼ ReadonlyMap.size ▼
local _size_10 = 0
for _ in empty do
	_size_10 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_11 = 0
for _ in full do
	_size_11 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlySet.size ▼
local _size_12 = 0
for _ in one do
	_size_12 += 1
end
-- ▲ ReadonlySet.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_13 = 0
for _ in empty do
	_size_13 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_14 = 0
for _ in full do
	_size_14 += 1
end
-- ▲ ReadonlyMap.size ▲
print("below:", _size_10 < 1, _size_11 < 1, 1 > _size_12, _size_13 <= 0, 0 >= _size_14)
-- ▼ ReadonlyMap.size ▼
local _size_15 = 0
for _ in read do
	_size_15 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlySet.size ▼
local _size_16 = 0
for _ in readSet do
	_size_16 += 1
end
-- ▲ ReadonlySet.size ▲
print("read-only:", _size_15 > 0, _size_16 == 0)
-- ▼ ReadonlyMap.size ▼
local _size_17 = 0
for _ in empty do
	_size_17 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_18 = 0
for _ in full do
	_size_18 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlySet.size ▼
local _size_19 = 0
for _ in one do
	_size_19 += 1
end
-- ▲ ReadonlySet.size ▲
-- ▼ ReadonlySet.size ▼
local _size_20 = 0
for _ in readSet do
	_size_20 += 1
end
-- ▲ ReadonlySet.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_21 = 0
for _ in full do
	_size_21 += 1
end
-- ▲ ReadonlyMap.size ▲
print("not:", not (_size_17 ~= 0 and _size_17 == _size_17 and _size_17), not (_size_18 ~= 0 and _size_18 == _size_18 and _size_18), not not (_size_19 ~= 0 and _size_19 == _size_19 and _size_19), not (_size_20 ~= 0 and _size_20 == _size_20 and _size_20), not (_size_21 == 0))
-- ▼ ReadonlyMap.size ▼
local _size_22 = 0
for _ in empty do
	_size_22 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_23 = 0
for _ in full do
	_size_23 += 1
end
-- ▲ ReadonlyMap.size ▲
print("chosen:", if _size_22 ~= 0 and _size_22 == _size_22 and _size_22 then "some" else "none", if _size_23 > 0 then "some" else "none")
-- ▼ ReadonlyMap.size ▼
local _size_24 = 0
for _ in full do
	_size_24 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlySet.size ▼
local _size_25 = 0
for _ in one do
	_size_25 += 1
end
-- ▲ ReadonlySet.size ▲
print("cast:", _size_24 > 0, _size_25 == 0)
-- ▼ ReadonlyMap.size ▼
local _size_26 = 0
for _ in empty do
	_size_26 += 1
end
-- ▲ ReadonlyMap.size ▲
if _size_26 ~= 0 and _size_26 == _size_26 and _size_26 then
	print("wrong")
end
-- ▼ ReadonlyMap.size ▼
local _size_27 = 0
for _ in full do
	_size_27 += 1
end
-- ▲ ReadonlyMap.size ▲
if _size_27 ~= 0 and _size_27 == _size_27 and _size_27 then
	print("if")
end
-- ▼ ReadonlyMap.size ▼
local _size_28 = 0
for _ in empty do
	_size_28 += 1
end
-- ▲ ReadonlyMap.size ▲
local _condition = _size_28 == 0
if _condition then
	-- ▼ ReadonlyMap.size ▼
	local _size_29 = 0
	for _ in full do
		_size_29 += 1
	end
	-- ▲ ReadonlyMap.size ▲
	_condition = _size_29 > 0
end
if _condition then
	print("both")
end
while true do
	-- ▼ ReadonlyMap.size ▼
	local _size_29 = 0
	for _ in full do
		_size_29 += 1
	end
	-- ▲ ReadonlyMap.size ▲
	if not (_size_29 > 0) then
		break
	end
	for key in full do
		full[key] = nil
	end
end
-- ▼ ReadonlyMap.size ▼
local _size_29 = 0
for _ in full do
	_size_29 += 1
end
-- ▲ ReadonlyMap.size ▲
print("after while:", _size_29)
repeat
	do
		one.a = nil
	end
	-- ▼ ReadonlySet.size ▼
	local _size_30 = 0
	for _ in one do
		_size_30 += 1
	end
	-- ▲ ReadonlySet.size ▲
until not (_size_30 ~= 0 and _size_30 == _size_30 and _size_30)
repeat
	do
		one.b = true
	end
	-- ▼ ReadonlySet.size ▼
	local _size_30 = 0
	for _ in one do
		_size_30 += 1
	end
	-- ▲ ReadonlySet.size ▲
until _size_30 ~= 0 and _size_30 == _size_30 and _size_30
repeat
	do
		one.b = nil
	end
	-- ▼ ReadonlySet.size ▼
	local _size_30 = 0
	for _ in one do
		_size_30 += 1
	end
	-- ▲ ReadonlySet.size ▲
until not (_size_30 ~= 0)
repeat
	do
		one.c = true
	end
	-- ▼ ReadonlySet.size ▼
	local _size_30 = 0
	for _ in one do
		_size_30 += 1
	end
	-- ▲ ReadonlySet.size ▲
until not (not (_size_30 ~= 0 and _size_30 == _size_30 and _size_30))
while true do
	-- ▼ ReadonlySet.size ▼
	local _size_30 = 0
	for _ in one do
		_size_30 += 1
	end
	-- ▲ ReadonlySet.size ▲
	if not not not (_size_30 ~= 0 and _size_30 == _size_30 and _size_30) then
		break
	end
	one.c = nil
end
-- ▼ ReadonlySet.size ▼
local _size_30 = 0
for _ in one do
	_size_30 += 1
end
-- ▲ ReadonlySet.size ▲
print("after both:", _size_30)
do
	full.c = 3
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			table.clear(full)
		else
			_shouldIncrement = true
		end
		-- ▼ ReadonlyMap.size ▼
		local _size_31 = 0
		for _ in full do
			_size_31 += 1
		end
		-- ▲ ReadonlyMap.size ▲
		if not (_size_31 ~= 0 and _size_31 == _size_31 and _size_31) then
			break
		end
		print("for")
	end
end
-- What stands before `.size()` runs once, and before what comes after it.
local asked = 0
local function made()
	asked += 1
	return {
		[asked] = true,
	}
end
-- ▼ ReadonlySet.size ▼
local _size_31 = 0
for _ in made() do
	_size_31 += 1
end
-- ▲ ReadonlySet.size ▲
print("once:", _size_31 > 0, asked)
local emptied = function(map)
	table.clear(map)
	-- ▼ ReadonlyMap.size ▼
	local _size_32 = 0
	for _ in map do
		_size_32 += 1
	end
	-- ▲ ReadonlyMap.size ▲
	return _size_32
end
full.d = 4
-- ▼ ReadonlyMap.size ▼
local _size_32 = 0
for _ in full do
	_size_32 += 1
end
-- ▲ ReadonlyMap.size ▲
print("before:", _size_32 > 0, emptied(full))
full.e = 5
-- ▼ ReadonlyMap.size ▼
local _size_33 = 0
for _ in full do
	_size_33 += 1
end
-- ▲ ReadonlyMap.size ▲
local held = _size_33 > 0
table.clear(full)
print("held:", held)
-- The number itself, or another question.
full.f = 6
full.g = 7
-- ▼ ReadonlyMap.size ▼
local _size_34 = 0
for _ in full do
	_size_34 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_35 = 0
for _ in full do
	_size_35 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_36 = 0
for _ in full do
	_size_36 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_37 = 0
for _ in full do
	_size_37 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_38 = 0
for _ in full do
	_size_38 += 1
end
-- ▲ ReadonlyMap.size ▲
print("counted:", _size_34, _size_35 == 2, _size_36 > 1, _size_37 >= 0, _size_38 - 1 > 0)
-- ▼ ReadonlyMap.size ▼
local _size_39 = 0
for _ in full do
	_size_39 += 1
end
-- ▲ ReadonlyMap.size ▲
local _condition_1 = _size_39
if _condition_1 ~= 0 and _condition_1 == _condition_1 and _condition_1 then
	_condition_1 = "yes"
end
-- ▼ ReadonlyMap.size ▼
local _size_40 = 0
for _ in empty do
	_size_40 += 1
end
-- ▲ ReadonlyMap.size ▲
local _condition_2 = _size_40
if not (_condition_2 ~= 0 and _condition_2 == _condition_2 and _condition_2) then
	_condition_2 = "no"
end
print("value:", _condition_1, _condition_2)
local _result = maybe
if _result ~= nil then
	-- ▼ ReadonlyMap.size ▼
	local _size_41 = 0
	for _ in _result do
		_size_41 += 1
	end
	-- ▲ ReadonlyMap.size ▲
	_result = _size_41
end
local _result_1 = maybe
if _result_1 ~= nil then
	-- ▼ ReadonlyMap.size ▼
	local _size_41 = 0
	for _ in _result_1 do
		_size_41 += 1
	end
	-- ▲ ReadonlyMap.size ▲
	_result_1 = _size_41
end
print("optional:", _result == 0, _result_1 ~= 0)
local list = { 1, 2 }
print("list:", #list > 0, #list == 0, #"text" > 0)
-- JavaScript's own have no size, so a run gives it a plain one of each.
local weak = function(map, set)
	-- ▼ ReadonlyMap.size ▼
	local _size_41 = 0
	for _ in map do
		_size_41 += 1
	end
	-- ▲ ReadonlyMap.size ▲
	-- ▼ ReadonlySet.size ▼
	local _size_42 = 0
	for _ in set do
		_size_42 += 1
	end
	-- ▲ ReadonlySet.size ▲
	-- ▼ ReadonlyMap.size ▼
	local _size_43 = 0
	for _ in map do
		_size_43 += 1
	end
	-- ▲ ReadonlyMap.size ▲
	return { _size_41 == 0, _size_42 > 0, not (_size_43 ~= 0 and _size_43 == _size_43 and _size_43) }
end
return {
	weak = weak,
}
