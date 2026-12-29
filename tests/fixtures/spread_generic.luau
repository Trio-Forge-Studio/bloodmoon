-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Spreads of what waits for a type parameter keep it apart from what is written beside it.
local function part(p, d)
	local _object = table.clone(p)
	setmetatable(_object, nil)
	_object.extra = 1
	local more = _object
	local _object_1 = {
		extra = "a",
	}
	for _k, _v in d do
		_object_1[_k] = _v
	end
	local some = _object_1
	return { more.extra, some.extra }
end
local function either(t, u, w)
	if w == nil then
		w = t
	end
	local _object = {
		x = 1,
	}
	if type(u) == "table" then
		for _k, _v in u do
			_object[_k] = _v
		end
	end
	local one = _object
	local _object_1 = {}
	if type(w) == "table" then
		for _k, _v in w do
			_object_1[_k] = _v
		end
	end
	_object_1.y = 2
	local two = _object_1
	local _object_2 = {}
	local _spread = (u or t)
	if type(_spread) == "table" then
		for _k, _v in _spread do
			_object_2[_k] = _v
		end
	end
	_object_2.z = 3
	local three = _object_2
	return { one.x, two.y, three.z }
end
local function set(s, item)
	local _object = table.clone(s)
	setmetatable(_object, nil)
	local _left = "items"
	local _array = {}
	local _length = #_array
	local _array_1 = s.items
	local _Length = #_array_1
	table.move(_array_1, 1, _Length, _length + 1, _array)
	_length += _Length
	_array[_length + 1] = item
	_object[_left] = _array
	return _object
end
local function defaults(d, p)
	local _object = table.clone(d)
	setmetatable(_object, nil)
	if type(p) == "table" then
		for _k, _v in p do
			_object[_k] = _v
		end
	end
	return _object
end
local function both(a, b)
	local _object = {}
	if type(a) == "table" then
		for _k, _v in a do
			_object[_k] = _v
		end
	end
	if type(b) == "table" then
		for _k, _v in b do
			_object[_k] = _v
		end
	end
	return _object
end
local function placed(p, q, r)
	local _object = table.clone(p)
	setmetatable(_object, nil)
	_object.n = 2
	local one = _object
	local _object_1 = table.clone(q)
	setmetatable(_object_1, nil)
	_object_1.k = 1
	local two = _object_1
	local _object_2 = {}
	if r then
		for _k, _v in r do
			_object_2[_k] = _v
		end
	end
	local three = _object_2
	local _exp = one.n
	local _exp_1 = two.m
	local _exp_2 = two.k
	local _condition = three.n
	if _condition == nil then
		_condition = 0
	end
	return { _exp, _exp_1, _exp_2, _condition }
end
return {
	part = part,
	either = either,
	set = set,
	defaults = defaults,
	both = both,
	placed = placed,
}
