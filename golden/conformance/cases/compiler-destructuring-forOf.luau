-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value = 7
for _, _binding in iterator do
	if _binding == nil then
		_binding = value + 1
	end
	value = _binding
	print(value)
end
for _, _binding in iterator do
	local _exp = target()
	local _index = key() + 1
	if _binding == nil then
		_binding = fallback()
	end
	_exp[_index] = _binding
end
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
for key, _binding, _binding_1 in iterator do
	if _binding == nil then
		_binding = { key }
	end
	local a = _binding[1]
	if _binding_1 == nil then
		_binding_1 = {
			value = a,
		}
	end
	local b = _binding_1.value
	print(a, b)
end
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
for key, read, _binding in iterator do
	local value
	if read == nil then
		read = function()
			return value
		end
	end
	if _binding == nil then
		_binding = { key }
	end
	value = _binding[1]
	print(read())
end
for key, read, _binding in iterator do
	if read == nil then
		read = function()
			return key
		end
	end
	if _binding == nil then
		_binding = { read() }
	end
	local value = _binding[1]
	print(value)
end
return nil
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local target = { 0 }
local function fallback()
	for _binding in map do
		target = _binding
	end
	return 1
end
for _, _binding in iterator do
	local _exp = target
	if _binding == nil then
		_binding = fallback()
	end
	_exp[1] = _binding
end
return nil
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
local target = { 0 }
local function fallback()
	for _binding in map do
		target = _binding
	end
	return 1
end
for _, _binding in iterator do
	local _exp = target
	if _binding == nil then
		_binding = fallback()
	end
	_exp[1] = _binding
end
return nil
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
local target = { 0 }
local function fallback()
	for _binding in map do
		target = _binding
	end
	return 1
end
for _, _binding in iterator do
	local _exp = target
	if _binding == nil then
		_binding = fallback()
	end
	_exp[1] = _binding
end
return nil
-- CASE 7
-- Compiled with roblox-ts v3.0.0-dev-d850993
local key = 0
local i = 0
for _binding, _binding_1 in map do
	key = _binding
	local _original = i
	i += 1
	values[_original + 1] = _binding_1
	print(key)
end
return nil
-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
local key = 0
local i = 0
for _binding, _binding_1 in map do
	key = _binding
	local _original = i
	i += 1
	values[_original + 1] = _binding_1
	print(key)
end
return nil
-- CASE 9
-- Compiled with roblox-ts v3.0.0-dev-d850993
local key = 0
local i = 0
for _binding, _binding_1 in map do
	key = _binding
	local _original = i
	i += 1
	values[_original + 1] = _binding_1
	print(key)
end
return nil
