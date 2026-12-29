-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Lists nested behind keys that are not plain names, and rest over a type parameter.
local b = 0
local c
local src = {
	["a-b"] = { 1, 2 },
	[3] = { 3 },
	k = {},
}
local key = "k"
local _binding = src
local _binding_1 = _binding["a-b"]
b = _binding_1[1]
c = _binding_1[2]
print(b, c)
local _binding_2 = src
local _binding_3 = _binding_2[3]
b = _binding_3[1]
print(b)
local _binding_4 = src
local _key = key
local _binding_5 = _binding_4[_key]
local _binding_6 = _binding_5[1]
if _binding_6 == nil then
	_binding_6 = 2
end
b = _binding_6
print(b)
local _binding_7 = src
local _binding_8 = _binding_7["a-b"]
if _binding_8 == nil then
	_binding_8 = { 1, 2 }
end
b = _binding_8[1]
print(b)
local lists = { { 42 }, { 99 } }
local at = "0"
local _binding_9 = lists
local _binding_10 = table.move(_binding_9, 1, #_binding_9, 1, {})
local _key_1 = at
local _binding_11 = _binding_10[_key_1 + 1]
b = _binding_11[1]
print(b)
local function without(t)
	local a = t.a
	local _rest = {}
	for _key_2, _value in t do
		if _key_2 ~= "a" then
			_rest[_key_2] = _value
		end
	end
	local others = _rest
	print(a)
	return others
end
print(without({
	a = 1,
	b = "x",
	c = true,
}).c)
local function narrowed(t)
	local k = t.k
	local _rest = {}
	for _key_2, _value in t do
		if _key_2 ~= "k" then
			_rest[_key_2] = _value
		end
	end
	local others = _rest
	return if others.v ~= nil then others.v else 0
end
print(narrowed({
	k = "a",
	v = 5,
}), narrowed({
	k = "b",
	w = "",
}))
return {
	without = without,
	narrowed = narrowed,
}
