-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
-- `{ x = k }` in an assignment: roblox-ts looks for `x` where the default stands.
local from = {}
exports.x = 0
local k = 2
exports.x = from.x
if exports.x == nil then
	exports.x = exports.x
end
exports.j = 3
local y = 0
y = from.y
if y == nil then
	y = j
end
local z = 1
z = from.z
if z == nil then
	z = k
end
local _binding = from
local _exp = exports
local _binding_1 = _binding.x
if _binding_1 == nil then
	_binding_1 = 5
end
_exp.x = _binding_1
local _binding_2 = _binding.y
if _binding_2 == nil then
	_binding_2 = k + 1
end
y = _binding_2
local _binding_3 = _binding.z
if _binding_3 == nil then
	local _condition = from.x
	if _condition == nil then
		_condition = 4
	end
	_binding_3 = _condition
end
z = _binding_3
print(exports.x, y, z)
return exports
