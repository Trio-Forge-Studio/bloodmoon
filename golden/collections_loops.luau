-- Compiled with roblox-ts v3.0.0-dev-d850993
for key, _binding in map do
	local first = _binding[1]
	print(key, first)
end
for _, _binding in weak do
	local second = _binding[2]
	print(second)
end
for key in map do
	print(key)
end
for _, value in map do
	print(value)
end
for _k, _v in map do
	local entry = { _k, _v }
	print(entry)
end
for text in set do
	print(text)
end
for key, value in pairs_of do
	print(key, value)
end
for _element, _element_1 in pairs_of do
	local pair = { _element, _element_1 }
	print(pair)
end
local _loose = loose
while true do
	local values = { _loose() }
	if values[1] == nil then
		break
	end
	print(values)
end
for value in loose do
	print(value)
end
for value in single do
	print(value)
end
for i = 1, 10 do
	print(i)
end
for i = 10, 1, -1 do
	print(i)
end
for i = 1, 10, 2 do
	print(i)
end
for i = 1, 10, step or 1 do
	print(i)
end
for i = 1, 10, -step do
	print(i)
end
local box = {
	at = 0,
	name = "",
}
for _, _v in list do
	box.at = _v
	print(box.at)
end
for _v = 1, 3 do
	box.at = _v
	print(box.at)
end
for _v in set do
	box.name = _v
	print(box.name)
end
local names = {
	one = true,
	two = true,
	["end"] = true,
	["not a name"] = true,
}
local numbers = {
	[1] = true,
	[2] = true,
	[step] = true,
}
print(names, numbers)
local _array = {}
local _length = #_array
local _listLength = #list
table.move(list, 1, _listLength, _length + 1, _array)
_length += _listLength
_array[_length + 1] = 1
_length += 1
for _v in set do
	_length += 1
	_array[_length] = _v
end
table.move(list, 1, #list, _length + 1, _array)
local _array_1 = {}
local _length_1 = #_array_1
for _k, _v in map do
	_length_1 += 1
	_array_1[_length_1] = { _k, _v }
end
local _array_2 = {}
local _length_2 = #_array_2
local _iterFunc = pairs_of
while true do
	local _results = { _iterFunc() }
	if _results[1] == nil then
		break
	end
	_length_2 += 1
	_array_2[_length_2] = _results
end
local _array_3 = {}
local _length_3 = #_array_3
local _iterFunc_1 = loose
while true do
	local _results = { _iterFunc_1() }
	if _results[1] == nil then
		break
	end
	_length_3 += 1
	_array_3[_length_3] = _results
end
local _array_4 = {}
local _length_4 = #_array_4
for _char in string.gmatch("text", utf8.charpattern) do
	_length_4 += 1
	_array_4[_length_4] = _char
end
print(_array, _array_1, _array_2, _array_3, _array_4)
return nil
