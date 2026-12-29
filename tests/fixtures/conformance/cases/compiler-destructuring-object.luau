-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local alias
alias = receiver().value
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local alias = receiver().value
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local Terrain
Terrain = game:GetService("Workspace").Terrain
return nil
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local Terrain = game:GetService("Workspace").Terrain
return nil
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value
local alias
value = receiver().value
if value == nil then
	value = fallback()
end
return nil
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value
local alias
alias = receiver().value
if alias == nil then
	alias = fallback()
end
return nil
-- CASE 7
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value = receiver().value
if value == nil then
	value = fallback()
end
return nil
-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value
local other
local rest
local key = 0
local _binding = receiver()
local _original = key
key += 1
local _key = _original
value = _binding[_key]
return nil
-- CASE 9
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value
local other
local rest
local key = 0
local _binding = receiver()
local _exp = target()
local _original = key
key += 1
_exp[_original] = _binding.value
return nil
-- CASE 10
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value
local other
local rest
local key = 0
local _binding = receiver()
value = _binding.value
other = _binding.other
return nil
-- CASE 11
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value
local other
local rest
local key = 0
local _binding = receiver()
local _binding_1 = _binding.nested
value = _binding_1.value
return nil
-- CASE 12
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value
local other
local rest
local key = 0
local _binding = receiver()
target().value = _binding.value
return nil
-- CASE 13
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value
local other
local rest
local key = 0
local _binding = receiver()
local _rest = {}
for _key, _value in _binding do
	_rest[_key] = _value
end
rest = _rest
return nil
-- CASE 14
-- Compiled with roblox-ts v3.0.0-dev-d850993
local key = 0
local _binding = receiver()
local _original = key
key += 1
local _key = _original
local value = _binding[_key]
return nil
-- CASE 15
-- Compiled with roblox-ts v3.0.0-dev-d850993
local key = 0
local _binding = receiver()
local first = _binding.first
local second = _binding.second
return nil
-- CASE 16
-- Compiled with roblox-ts v3.0.0-dev-d850993
local key = 0
local _binding = receiver()
local _binding_1 = _binding.nested
local value = _binding_1.value
return nil
-- CASE 17
-- Compiled with roblox-ts v3.0.0-dev-d850993
local key = 0
local _binding = receiver()
local value = _binding[0]
return nil
-- CASE 18
-- Compiled with roblox-ts v3.0.0-dev-d850993
local key = 0
local _binding = receiver()
local _rest = {}
for _key, _value in _binding do
	_rest[_key] = _value
end
local rest = _rest
return nil
-- CASE 19
-- Compiled with roblox-ts v3.0.0-dev-d850993
local key = 0
local _binding = receiver()
local value = _binding.first
return nil
-- CASE 20
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value
local _binding = receiver()
value = _binding.value
local result = _binding
return nil
-- CASE 21
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value
value = ({
	value = 42,
}).value
return nil
-- CASE 22
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value = ({
	value = 42,
}).value
return nil
-- CASE 23
-- Compiled with roblox-ts v3.0.0-dev-d850993
local rounded = options.rounded
if rounded == nil then
	rounded = x + 1e16 - 1e16
end
local sum = options.sum
if sum == nil then
	sum = x + 1_000
end
local item = options.item
if item == nil then
	item = table.remove(values, x)
end
return nil
-- CASE 24
-- Compiled with roblox-ts v3.0.0-dev-d850993
local count = 0
local value
local _original = count
count += 1
value = receiver(_original).value
return nil
-- CASE 25
-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
exports.value = 0
exports.value = receiver().value
if exports.value == nil then
	exports.value = 42
end
return exports
-- CASE 26
-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
exports.value = receiver().value
if exports.value == nil then
	exports.value = 42
end
exports.value += 1
return exports
-- CASE 27
-- Compiled with roblox-ts v3.0.0-dev-d850993
local count = 0
local _original = count
count += 1
local value = receiver(_original).value
return nil
