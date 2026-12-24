-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Interfaces and classes built on an `IterableFunction` of tuples, like the `World` of matter.
local function all(rows, world, names, deep, mixed)
	for id, data in rows do
		print(id, data)
	end
	for id, data in world do
		-- ▼ ReadonlyMap.size ▼
		local _size = 0
		for _ in data do
			_size += 1
		end
		-- ▲ ReadonlyMap.size ▲
		print(id, _size, world:size())
	end
	for _id, _data in world do
		local row = { _id, _data }
		print(row)
	end
	for _element, _element_1 in deep do
		local row = { _element, _element_1 }
		print(row[1])
	end
	for name in names do
		print(name)
	end
	for id in mixed do
		print(id)
	end
	local _value = { world() }
	local _done = _value[1] == nil
	local first = if _done then nil else _value
	local _value_1
	if not _done then
		local _value_2 = { world() }
		_done = _value_2[1] == nil
		_value_1 = if _done then nil else _value_2
	end
	local second = _value_1
	local _value_2 = { mixed() }
	local _done_1 = _value_2[1] == nil
	local one = if _done_1 then nil else _value_2
	local _array = {}
	local _length = #_array
	local _iterFunc = world
	while true do
		local _results = { _iterFunc() }
		if _results[1] == nil then
			break
		end
		_length += 1
		_array[_length] = _results
	end
	local _iterFunc_1 = rows
	while true do
		local _results = { _iterFunc_1() }
		if _results[1] == nil then
			break
		end
		_length += 1
		_array[_length] = _results
	end
	local list = _array
	local _array_1 = {}
	local _length_1 = #_array_1
	for _result in names do
		_length_1 += 1
		_array_1[_length_1] = _result
	end
	local more = _array_1
	return { first, second, one, list, more }
end
local function bound(steps, world)
	for id, name in steps do
		print(id, name)
	end
	local _steps = steps
	while true do
		local step = { _steps() }
		if step[1] == nil then
			break
		end
		print(step)
	end
	for _id, _data in world do
		local step = { _id, _data }
		print(step)
	end
end
return {
	all = all,
	bound = bound,
}
