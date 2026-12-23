-- Compiled with roblox-ts v3.0.0-dev-d850993
local at = "a"
local count = 0
local change = function()
	at = "b"
	local _ = at
	return 1
end
local computed = {
	[at] = 1,
	[key()] = 2,
	[`{at}!`] = 3,
}
local _key = at
local changed = {
	[_key] = change(),
	after = at,
}
local _object = {
	first = next(),
}
local _key_1 = at
_object[_key_1] = change()
local _left = "last"
local _original = count
count += 1
_object[_left] = _original
local several = _object
local _object_1 = {
	first = count,
}
local _left_1 = at
at = "c"
_object_1[_left_1] = at
_object_1.last = at
local kept = _object_1
local _object_2 = {}
local _original_1 = count
count += 1
local _left_2 = _original_1
_object_2[_left_2] = count
local _left_3 = count
local _original_2 = count
count += 1
_object_2[_left_3] = _original_2
local before = _object_2
local _object_3 = {}
local _left_4 = "a"
local _object_4 = {}
local _left_5 = "b"
local _original_3 = count
count += 1
_object_4[_left_5] = _original_3
_object_3[_left_4] = _object_4
_object_3.c = count
local _left_6 = "d"
local _original_4 = count
count += 1
_object_3[_left_6] = { _original_4, count }
local nested = _object_3
local functions = {
	[at] = function()
		return at
	end,
	plain = function(self)
		return 1
	end,
	[key()] = function(self)
		return 2
	end,
}
local _object_5 = {}
local _left_7 = "n"
local _original_5 = count
count += 1
_object_5[_left_7] = _original_5
function _object_5:plain()
	return 1
end
_object_5[at] = function(self)
	return 2
end
_object_5.arrow = function()
	return 3
end
_object_5["end"] = function(self) end
local later = _object_5
print(computed, changed, several, kept, before, nested, functions, later)
local _key_2 = at
local made = {
	[_key_2] = change(),
	b = next(),
}
local _map = {
	a = next(),
}
local _key_3 = at
_map[_key_3] = change()
_map[at] = 1
local held = _map
local _original_6 = count
count += 1
local counted = {
	a = _original_6,
	[at] = count,
}
local set = {
	[at] = true,
	[`{change()}`] = true,
	[at] = true,
}
print(made, held, counted, set)
local _exp = count
local _original_7 = count
count += 1
print({ _exp, _original_7, count }, { next(), next() }, { at, change(), at })
local _array = {}
local _length = #_array
local _listLength = #list
table.move(list, 1, _listLength, _length + 1, _array)
_length += _listLength
_array[_length + 1] = count
local _original_8 = count
count += 1
_array[_length + 2] = _original_8
_length += 2
for _k, _v in map do
	_length += 1
	_array[_length] = { _k, _v }
end
_array[_length + 1] = next()
print(_array)
return nil
