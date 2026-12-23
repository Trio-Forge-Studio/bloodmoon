-- Compiled with roblox-ts v3.0.0-dev-d850993
for _name, _count in labeled do
	local each = { _name, _count }
	print(each)
end
for _element, _element_1, _last in words do
	local each = { _element, _element_1, _last }
	print(each[1], each[3])
end
for name, count in labeled do
	print(name, count)
end
local _open = open
while true do
	local each = { _open() }
	if each[1] == nil then
		break
	end
	print(#each, each[1])
end
local _named = named
while true do
	local each = { _named() }
	if each[1] == nil then
		break
	end
	print(each)
end
for first, second in named do
	print(first, second)
end
local _named_1 = named
while true do
	local _binding = { _named_1() }
	if _binding[1] == nil then
		break
	end
	local first = _binding[1]
	local others = table.move(_binding, 2, #_binding, 1, {})
	print(first, others)
end
for _k, _v in map do
	local _binding = { _k, _v }
	local key = _binding[1]
	local others = table.move(_binding, 2, #_binding, 1, {})
	print(key, others)
end
for _name, _count in labeled do
	local _binding = { _name, _count }
	local name = _binding[1]
	local others = table.move(_binding, 2, #_binding, 1, {})
	print(name, others)
end
local _either = either
while true do
	local each = { _either() }
	if each[1] == nil then
		break
	end
	print(each)
end
local taken = {}
local one
local _labeled = labeled
while true do
	local _v = { _labeled() }
	if _v[1] == nil then
		break
	end
	one = _v
	table.insert(taken, { one[1], one[2] })
end
local _array = {}
local _length = #_array
local _iterFunc = labeled
while true do
	local _results = { _iterFunc() }
	if _results[1] == nil then
		break
	end
	_length += 1
	_array[_length] = _results
end
local _array_1 = {}
local _length_1 = #_array_1
local _iterFunc_1 = named
while true do
	local _results = { _iterFunc_1() }
	if _results[1] == nil then
		break
	end
	_length_1 += 1
	_array_1[_length_1] = _results
end
print(taken, _array, _array_1)
local function all(from)
	local _from = from
	while true do
		local each = { _from() }
		if each[1] == nil then
			break
		end
		print(each)
	end
end
all(labeled)
return nil
