-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What stands behind `...` in an assignment says what the value is.
local options
local _binding = {
	size = { 1, "a" },
}
local _rest = {}
for _key, _value in _binding do
	_rest[_key] = _value
end
options = _rest
print(options.size[2])
local kind
local _binding_1 = {
	kind = "x",
	size = { 2, "b" },
}
kind = _binding_1.kind
local _rest_1 = {}
for _key, _value in _binding_1 do
	if _key ~= "kind" then
		_rest_1[_key] = _value
	end
end
options = _rest_1
print(kind, options.size[1])
local handlers
local _binding_2 = {
	run = function(x)
		return x - 1
	end,
}
local _rest_2 = {}
for _key, _value in _binding_2 do
	_rest_2[_key] = _value
end
handlers = _rest_2
print(handlers.run(3))
-- An array that would grow says nothing in code that never runs.
local function never()
	local seen = {}
	table.insert(seen, 1)
	return #seen
end
print(never())
return {
	never = never,
}
