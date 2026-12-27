-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What nothing is known of can still be copied by a pattern that assigns.
local things = {
	one = {
		a = 1,
	},
}
local rest
local _binding = things.one
local _rest = {}
for _key, _value in _binding do
	_rest[_key] = _value
end
rest = _rest
print(rest.a)
for _, _binding_1 in { things.one } do
	local _rest_1 = {}
	for _key, _value in _binding_1 do
		_rest_1[_key] = _value
	end
	rest = _rest_1
	print(rest.a + 1)
end
return nil
