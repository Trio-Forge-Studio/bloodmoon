-- Compiled with roblox-ts v3.0.0
local i = 0
print(tagged[1], named[1], tagged[i + 1], named[i + 1], #tagged, table.concat(named, ", "))
print(like[0], like[i], #like)
for _, x in tagged do
	print(x)
end
for _, x in named do
	print(x)
end
local _array = {}
local _length = #_array
table.move(tagged, 1, #tagged, _length + 1, _array)
local _array_1 = {}
local _length_1 = #_array_1
local _namedLength = #named
table.move(named, 1, _namedLength, _length_1 + 1, _array_1)
_length_1 += _namedLength
_array_1[_length_1 + 1] = "a"
print(_array, _array_1, unpack(tagged))
local _binding = tagged
local a = _binding[1]
local b = _binding[2]
print(a, b)
table.insert(tagged, 1)
named[3] = "x"
return nil
