-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The members that `packages/types/language/maps.d.ts` gives a map and a set, which no project reads yet: what is used here
-- is declared as it is there, but for `Iterable`, which the types of today can't hold. `size` is not here: today's types have
-- `size()` by that name.
local reads = 0
local function prices()
	reads += 1
	return {
		apple = 3,
		pear = 5,
		plum = 7,
	}
end
local function sorted(words)
	table.sort(words)
	return table.concat(words, ",")
end
local function ordered(numbers)
	TS.sort(numbers, function(a, b)
		return a < b
	end)
	return table.concat(numbers, ",")
end
local function built()
	local map = prices()
	local _map = {}
	for _k, _v in map do
		_map[_k] = _v
	end
	local copy = _map
	local _map_1 = {}
	for _k, _v in map do
		_map_1[_k] = _v
	end
	local again = _map_1
	local _array = {}
	local _length = #_array
	for _k, _v in map do
		_length += 1
		_array[_length] = { _k, _v }
	end
	local _map_2 = {}
	for _, _v in _array do
		_map_2[_v[1]] = _v[2]
	end
	local spread = _map_2
	local doubled = {
		a = 1,
		a = 2,
	}
	copy.fig = 1
	again.apple = nil
	print(map, copy, again, spread, doubled)
	local _array_1 = {}
	local _length_1 = #_array_1
	for _k, _v in map do
		_length_1 += 1
		_array_1[_length_1] = { _k, _v }
	end
	local _map_3 = {}
	for _, _v in _array_1 do
		_map_3[_v[1]] = _v[2]
	end
	local _map_4 = {}
	for _k, _v in prices() do
		_map_4[_k] = _v
	end
	print(_map_3, _map_4, reads)
	local _map_5 = {}
	for _k, _v in { "x", "y" } do
		_map_5[_k - 1] = _v
	end
	print(_map_5)
	local _set = {}
	for _char in string.gmatch("hello", utf8.charpattern) do
		_set[_char] = true
	end
	local letters = _set
	local numbers = {
		[1] = true,
		[2] = true,
		[2] = true,
		[3] = true,
	}
	local list = { 4, 4, 5 }
	local _set_1 = {}
	for _k in numbers do
		_set_1[_k] = true
	end
	local other = _set_1
	other[9] = true
	local _set_2 = {}
	for _, _v in list do
		_set_2[_v] = true
	end
	print(letters, numbers, other, _set_2)
	local _set_3 = {}
	for _k in map do
		_set_3[_k] = true
	end
	local _set_4 = {}
	for _, _v in map do
		_set_4[_v] = true
	end
	local _set_5 = {}
	for _k in numbers do
		_set_5[_k] = true
	end
	local _set_6 = {}
	for _k in {} do
		_set_6[_k] = true
	end
	print(_set_3, _set_4, _set_5, _set_6)
	local held = {
		name = "Rex",
		owner = "Ann",
	}
	local _set_7 = {}
	for _k in {
		[held] = true,
	} do
		_set_7[_k] = true
	end
	print(setmetatable(_set_7, {
		__mode = "k",
	})[held] ~= nil)
end
local found
local function viewed()
	local map = prices()
	local set = {
		[1] = true,
		[2] = true,
		[3] = true,
	}
	local keys = {}
	for key in map do
		table.insert(keys, key)
	end
	local total = 0
	for _, value in map do
		total += value
	end
	local lines = {}
	for key, value in map do
		table.insert(lines, `{key}={value}`)
	end
	for _k, _v in map do
		local pair = { _k, _v }
		table.insert(lines, `{pair[1]}+{pair[2]}`)
	end
	for key in map do
		table.insert(lines, key)
	end
	print(sorted(keys), total, sorted(lines), reads)
	local seen = {}
	for value in set do
		table.insert(seen, value)
	end
	for value in set do
		table.insert(seen, value + 3)
	end
	for _v in set do
		local _binding = { _v, _v }
		local first = _binding[1]
		local second = _binding[2]
		table.insert(seen, first + second + 10)
	end
	print(ordered(seen))
	local held = ""
	for _v in map do
		held = _v
		if held == "pear" then
			break
		end
	end
	print(held)
	print((found(map, 5)), (found(map, 4)))
end
function found(map, price)
	for key, value in map do
		if value == price then
			return key
		end
	end
	return nil
end
local function doubling()
	reads += 1
	return function(value)
		return value * 2
	end
end
local function count(...)
	local all = { ... }
	return #all
end
local function listed()
	local map = prices()
	local set = {
		[5] = true,
		[6] = true,
	}
	local _array = {}
	local _length = #_array
	for _k in map do
		_length += 1
		_array[_length] = _k
	end
	local _exp = sorted(_array)
	local _array_1 = {}
	local _length_1 = #_array_1
	for _, _v in map do
		_length_1 += 1
		_array_1[_length_1] = _v
	end
	local _exp_1 = ordered(_array_1)
	local _array_2 = { 0 }
	local _length_2 = #_array_2
	for _k in set do
		_length_2 += 1
		_array_2[_length_2] = _k
	end
	_array_2[_length_2 + 1] = 9
	print(_exp, _exp_1, ordered(_array_2))
	local _array_3 = {}
	local _length_3 = #_array_3
	for _k in prices() do
		_length_3 += 1
		_array_3[_length_3] = _k
	end
	_array_3[_length_3 + 1] = "fig"
	print(sorted(_array_3), reads)
	local _array_4 = {}
	local _length_4 = 0
	for _k in map do
		_length_4 += 1
		_array_4[_length_4] = _k
	end
	local _exp_2 = count(unpack(_array_4))
	local _array_5 = {}
	local _length_5 = 0
	for _k in {} do
		_length_5 += 1
		_array_5[_length_5] = _k
	end
	print(_exp_2, count(unpack(_array_5)))
	local _result = {}
	local _length_6 = 0
	for _k in map do
		_length_6 += 1
		_result[_length_6] = _k
	end
	local _exp_3 = sorted(_result)
	local _exp_4 = map
	local _arg = function(value)
		return value * 2
	end
	local _result_1 = {}
	local _length_7 = 0
	for _, _v in _exp_4 do
		_length_7 += 1
		_result_1[_length_7] = _arg(_v, _length_7 - 1)
	end
	print(_exp_3, ordered(_result_1))
	-- The type is named: our checker does not infer it from a set that has `symmetricDifference`, as TypeScript does.
	local _result_2 = {}
	local _length_8 = 0
	for _v in set do
		_length_8 += 1
		_result_2[_length_8] = _v
	end
	local _exp_5 = ordered(_result_2)
	local _exp_6 = set
	local _arg_1 = function(value, at)
		return value * 10 + at - at
	end
	local _result_3 = {}
	local _length_9 = 0
	for _k in _exp_6 do
		_length_9 += 1
		_result_3[_length_9] = _arg_1(_k, _length_9 - 1)
	end
	print(_exp_5, ordered(_result_3))
	local _exp_7 = map
	local _arg_2 = function(_, at)
		return at
	end
	local _result_4 = {}
	local _length_10 = 0
	for _k in _exp_7 do
		_length_10 += 1
		_result_4[_length_10] = _arg_2(_k, _length_10 - 1)
	end
	print(ordered(_result_4))
	local _result_5 = {}
	local _length_11 = 0
	for _k, _v in map do
		_length_11 += 1
		_result_5[_length_11] = { _k, _v }
	end
	local _exp_8 = #_result_5
	local _array_6 = {}
	local _length_12 = #_array_6
	for _v in set do
		_length_12 += 1
		_array_6[_length_12] = { _v, _v }
	end
	local _exp_9 = #_array_6
	local _array_7 = {}
	local _length_13 = #_array_7
	for _k, _v in map do
		_length_13 += 1
		_array_7[_length_13] = { _k, _v }
	end
	print(_exp_8, _exp_9, #_array_7)
	-- The function is worked out once, after the source.
	local _exp_10 = map
	local _arg_3 = doubling()
	local _result_6 = {}
	local _length_14 = 0
	for _, _v in _exp_10 do
		_length_14 += 1
		_result_6[_length_14] = _arg_3(_v, _length_14 - 1)
	end
	print(ordered(_result_6), reads)
end
local function changed()
	local map = prices()
	for key in map do
		map[key] = nil
	end
	local other = prices()
	for key, value in other do
		if value < 6 then
			other[key] = nil
		end
	end
	local set = {
		[1] = true,
		[2] = true,
		[3] = true,
	}
	for value in set do
		set[value] = nil
	end
	print(next(map) == nil, other, next(set) == nil)
	map.a = 1
	map.b = 2
	local _arg0 = function(value, key, whole)
		return print(key, value, whole == map)
	end
	for _k, _v in map do
		_arg0(_v, _k, map)
	end
end
local function combined()
	local a = {
		[1] = true,
		[2] = true,
		[3] = true,
	}
	local b = {
		[2] = true,
		[3] = true,
		[4] = true,
	}
	local none = {}
	print(TS.union(a, b), TS.intersection(a, b), TS.difference(a, b), TS.symmetricDifference(a, b))
	print(TS.union(a, none), TS.union(none, a), TS.intersection(a, none), TS.difference(none, a), TS.symmetricDifference(a, none))
	local same = TS.union(a, a)
	same[99] = true
	print(same, a, TS.union(a, a) == a, TS.difference(a, a), TS.symmetricDifference(a, a), TS.intersection(a, a))
	print(TS.isSubsetOf(a, a), TS.isSubsetOf(a, b), TS.isSubsetOf(none, a), TS.isSubsetOf(a, none))
	local _exp = TS.isSupersetOf(a, a)
	local _exp_1 = TS.isSupersetOf(a, none)
	local _exp_2 = TS.isSupersetOf(none, a)
	local _exp_3 = TS.union(a, b)
	print(_exp, _exp_1, _exp_2, TS.isSupersetOf(_exp_3, b))
	local _exp_4 = TS.isDisjointFrom(a, b)
	local _exp_5 = TS.isDisjointFrom(a, none)
	local _arg0 = {
		[7] = true,
	}
	print(_exp_4, _exp_5, TS.isDisjointFrom(a, _arg0), TS.isDisjointFrom(none, none))
end
local function grouped()
	local pets = { {
		name = "Rex",
		owner = "Ann",
	}, {
		name = "Tom",
		owner = "Bo",
	}, {
		name = "Kit",
		owner = "Ann",
	} }
	local teams = TS.groupBy(pets, function(pet)
		return pet.owner
	end)
	for _, owner in { "Ann", "Bo" } do
		local team = teams[owner]
		local _arg0 = function(pet)
			return pet.name
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#team)
		for _k, _v in team do
			_newValue[_k] = _arg0(_v, _k - 1, team)
		end
		-- ▲ ReadonlyArray.map ▲
		print(owner, table.concat(_newValue, ","), #team)
	end
	print(TS.groupBy({ 1, 2, 3, 4, 5 }, function(value)
		return if value % 2 == 0 then "even" else "odd"
	end))
	print(TS.groupBy({ 10, 20, 30 }, function(_, at)
		return at > 0
	end))
	print(TS.groupBy({}, function(value)
		return value
	end))
	local _array = {}
	local _length = 0
	for _v in {
		[8] = true,
	} do
		_length += 1
		_array[_length] = _v
	end
	print(TS.groupBy(_array, function(value)
		return value
	end))
end
return {
	built = built,
	viewed = viewed,
	listed = listed,
	changed = changed,
	combined = combined,
	grouped = grouped,
}
