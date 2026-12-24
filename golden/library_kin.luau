-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What an interface or a class built on a type of the library does, where that decides the Luau.
local function more(x)
	local give = function()
		return unpack(x)
	end
	local a = give()
	print(a, { give() }, (select(2, give())), give())
	return unpack(x)
end
local function lists(x, i)
	x[1] = x[i + 1] + x[i]
	for _, v in x do
		print(v, unpack(x))
	end
	local first = x[1]
	local others = table.move(x, 2, #x, 1, {})
	local _array = { first, others, x[#x] }
	local _length = #_array
	table.move(x, 1, #x, _length + 1, _array)
	return _array
end
local function tables(x)
	for k, v in x do
		print(k, v)
	end
	local _key
	local _value
	_key, _value = next(x, _key)
	local _done = _key == nil
	local first = if _done then nil else { _key, _value }
	local _array = { first }
	local _length = #_array
	for _k, _v in x do
		_length += 1
		_array[_length] = { _k, _v }
	end
	return _array
end
local function several(x, y)
	local give = function()
		return unpack(x)
	end
	local a, b = give()
	local held = { give() }
	print(a, b, held, (give()), give())
	local pair = function()
		return unpack(y)
	end
	print((select(2, pair())))
	return unpack(x)
end
local function readonly(x, y)
	-- ▼ ReadonlySet.size ▼
	local _size = 0
	for _ in x do
		_size += 1
	end
	-- ▲ ReadonlySet.size ▲
	-- ▼ ReadonlyMap.size ▼
	local _size_1 = 0
	for _ in y do
		_size_1 += 1
	end
	-- ▲ ReadonlyMap.size ▲
	return _size + _size_1
end
return {
	more = more,
	lists = lists,
	tables = tables,
	several = several,
	readonly = readonly,
}
