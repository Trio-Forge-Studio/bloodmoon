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
print("equal:", next(empty) == nil, next(full) == nil, next(empty) == nil, next(one) ~= nil, next(one) ~= nil)
print("above:", next(empty) ~= nil, next(full) ~= nil, next(empty) ~= nil, next(one) ~= nil, next(full) ~= nil)
print("below:", next(empty) == nil, next(full) == nil, next(one) == nil, next(empty) == nil, next(full) == nil)
print("read-only:", next(read) ~= nil, next(readSet) == nil)
print("not:", next(empty) == nil, next(full) == nil, not (next(one) == nil), (next(readSet) == nil), not (next(full) == nil))
print("chosen:", if next(empty) ~= nil then "some" else "none", if next(full) ~= nil then "some" else "none")
print("cast:", (next(full) ~= nil), (next(one) == nil))
if next(empty) ~= nil then
	print("wrong")
end
if next(full) ~= nil then
	print("if")
end
if next(empty) == nil and next(full) ~= nil then
	print("both")
end
while next(full) ~= nil do
	for key in full do
		full[key] = nil
	end
end
-- ▼ ReadonlyMap.size ▼
local _size = 0
for _ in full do
	_size += 1
end
-- ▲ ReadonlyMap.size ▲
print("after while:", _size)
repeat
	do
		one.a = nil
	end
until not (next(one) ~= nil)
repeat
	do
		one.b = true
	end
until next(one) ~= nil
repeat
	do
		one.b = nil
	end
until not (next(one) ~= nil)
repeat
	do
		one.c = true
	end
until not (next(one) == nil)
while not (next(one) == nil) do
	one.c = nil
end
-- ▼ ReadonlySet.size ▼
local _size_1 = 0
for _ in one do
	_size_1 += 1
end
-- ▲ ReadonlySet.size ▲
print("after both:", _size_1)
do
	full.c = 3
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			table.clear(full)
		else
			_shouldIncrement = true
		end
		if not (next(full) ~= nil) then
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
print("once:", next(made()) ~= nil, asked)
local emptied = function(map)
	table.clear(map)
	-- ▼ ReadonlyMap.size ▼
	local _size_2 = 0
	for _ in map do
		_size_2 += 1
	end
	-- ▲ ReadonlyMap.size ▲
	return _size_2
end
full.d = 4
print("before:", next(full) ~= nil, emptied(full))
full.e = 5
local held = next(full) ~= nil
table.clear(full)
print("held:", held)
-- The number itself, or another question.
full.f = 6
full.g = 7
-- ▼ ReadonlyMap.size ▼
local _size_2 = 0
for _ in full do
	_size_2 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_3 = 0
for _ in full do
	_size_3 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_4 = 0
for _ in full do
	_size_4 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_5 = 0
for _ in full do
	_size_5 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlyMap.size ▼
local _size_6 = 0
for _ in full do
	_size_6 += 1
end
-- ▲ ReadonlyMap.size ▲
print("counted:", _size_2, _size_3 == 2, _size_4 > 1, _size_5 >= 0, _size_6 - 1 > 0)
-- ▼ ReadonlyMap.size ▼
local _size_7 = 0
for _ in full do
	_size_7 += 1
end
-- ▲ ReadonlyMap.size ▲
local _condition = _size_7
if _condition ~= 0 and _condition == _condition and _condition then
	_condition = "yes"
end
-- ▼ ReadonlyMap.size ▼
local _size_8 = 0
for _ in empty do
	_size_8 += 1
end
-- ▲ ReadonlyMap.size ▲
local _condition_1 = _size_8
if not (_condition_1 ~= 0 and _condition_1 == _condition_1 and _condition_1) then
	_condition_1 = "no"
end
print("value:", _condition, _condition_1)
local _result = maybe
if _result ~= nil then
	-- ▼ ReadonlyMap.size ▼
	local _size_9 = 0
	for _ in _result do
		_size_9 += 1
	end
	-- ▲ ReadonlyMap.size ▲
	_result = _size_9
end
local _result_1 = maybe
if _result_1 ~= nil then
	-- ▼ ReadonlyMap.size ▼
	local _size_9 = 0
	for _ in _result_1 do
		_size_9 += 1
	end
	-- ▲ ReadonlyMap.size ▲
	_result_1 = _size_9
end
print("optional:", _result == 0, _result_1 ~= 0)
local list = { 1, 2 }
print("list:", #list > 0, #list == 0, #"text" > 0)
-- JavaScript's own have no size, so a run gives it a plain one of each.
local weak = function(map, set)
	return { next(map) == nil, next(set) ~= nil, next(map) == nil }
end
return {
	weak = weak,
}
