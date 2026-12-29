-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
local one = TS.import(script, script, "lib").one
exports.two = TS.import(script, script, "lib").two
local _array = {}
local _length = #_array
local _array_1 = { one }
local _Length = #_array_1
table.move(_array_1, 1, _Length, _length + 1, _array)
_length += _Length
local _array_2 = { 2 }
table.move(_array_2, 1, #_array_2, _length + 1, _array)
local list = _array
local _binding = {
	a = 1,
	b = 2,
}
local a = _binding.a
local _rest = {}
for _key, _value in _binding do
	if _key ~= "a" then
		_rest[_key] = _value
	end
end
local rest = _rest
local later = TS.async(function()
	local _object = table.clone(rest)
	setmetatable(_object, nil)
	return _object
end)
exports.later = later
exports.list = list
exports.a = a
exports.rest = rest
return exports
