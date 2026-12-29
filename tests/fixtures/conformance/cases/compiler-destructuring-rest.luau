-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _binding = iterator
local _value = { _binding() }
local _done = _value[1] == nil
local _binding_1 = if _done then nil else _value
local first = _binding_1[1]
local value = _binding_1[2]
if value == nil then
	iterator = replacement
	local _ = iterator
	value = 99
end
local _value_1
if not _done then
	local _value_2 = { _binding() }
	_done = _value_2[1] == nil
	_value_1 = if _done then nil else _value_2
end
local second = _value_1
local _rest = {}
if not _done then
	local _length = 0
	while true do
		local _value_2 = { _binding() }
		if _value_2[1] == nil then
			break
		end
		_length += 1
		_rest[_length] = _value_2
	end
end
local rest = _rest
print(first, value, second, rest)
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local calls = 0
local iterator
iterator = (function()
	calls += 1
	iterator = (function()
		error("replacement iterator")
	end)
	return if calls <= 3 then calls else nil
end)
local _binding = iterator
local _value = _binding()
local _done = _value == nil
local first = _value
local _value_1
if not _done then
	local _value_2 = _binding()
	_done = _value_2 == nil
	_value_1 = _value_2
end
local second = _value_1
local _rest = {}
if not _done then
	local _length = 0
	while true do
		local _value_2 = _binding()
		if _value_2 == nil then
			break
		end
		_length += 1
		_rest[_length] = _value_2
	end
end
local rest = _rest
print(first, second, rest)
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _binding = iterator
local _exp = target()
local _index = key() + 1
local _rest = {}
local _length = 0
while true do
	local _value = _binding()
	if _value == nil then
		break
	end
	_length += 1
	_rest[_length] = _value
end
_exp[_index] = _rest
return nil
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _binding = iterator
local _exp = target()
local _index = key() + 1
local _rest = {}
local _length = 0
while true do
	local _value = { _binding() }
	if _value[1] == nil then
		break
	end
	_length += 1
	_rest[_length] = _value
end
_exp[_index] = _rest
return nil
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _value = { iterator() }
local _done = _value[1] == nil
local first = if _done then nil else _value
if not _done then
	local _value_1 = iterator()
	_done = _value_1 == nil
end
local _rest = {}
if not _done then
	local _length = 0
	while true do
		local _value_1 = { iterator() }
		if _value_1[1] == nil then
			break
		end
		_length += 1
		_rest[_length] = _value_1
	end
end
local rest = _rest
return {
	first = first,
	rest = rest,
}
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _value = iterator()
local _done = _value == nil
local first = _value
if not _done then
	local _value_1 = iterator()
	_done = _value_1 == nil
end
local _rest = {}
if not _done then
	local _length = 0
	while true do
		local _value_1 = iterator()
		if _value_1 == nil then
			break
		end
		_length += 1
		_rest[_length] = _value_1
	end
end
local rest = _rest
return {
	first = first,
	rest = rest,
}
-- CASE 7
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _value = { iterator() }
local _done = _value[1] == nil
local first = if _done then nil else _value
if not _done then
	local _value_1 = iterator()
	_done = _value_1 == nil
end
local _rest = {}
if not _done then
	local _length = 0
	while true do
		local _value_1 = { iterator() }
		if _value_1[1] == nil then
			break
		end
		_length += 1
		_rest[_length] = _value_1
	end
end
local rest = _rest
return {
	first = first,
	rest = rest,
}
-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _binding = iterator
local _exp = target()
local _value = _binding()
local _done = _value == nil
local _binding_1 = _value
if _binding_1 == nil then
	_binding_1 = fallback()
end
_exp.value = _binding_1
if not _done then
	local _value_1 = _binding()
	_done = _value_1 == nil
end
local _exp_1 = target()
local _rest = {}
if not _done then
	local _length = 0
	while true do
		local _value_1 = _binding()
		if _value_1 == nil then
			break
		end
		_length += 1
		_rest[_length] = _value_1
	end
end
_exp_1.rest = _rest
return nil
-- CASE 9
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _binding = iterator
local _exp = target()
local _value = { _binding() }
local _done = _value[1] == nil
local _binding_1 = if _done then nil else _value
if _binding_1 == nil then
	_binding_1 = { fallback() }
end
_exp.value = _binding_1
if not _done then
	local _value_1 = _binding()
	_done = _value_1 == nil
end
local _exp_1 = target()
local _rest = {}
if not _done then
	local _length = 0
	while true do
		local _value_1 = { _binding() }
		if _value_1[1] == nil then
			break
		end
		_length += 1
		_rest[_length] = _value_1
	end
end
_exp_1.rest = _rest
return nil
-- CASE 10
-- Compiled with roblox-ts v3.0.0-dev-d850993
for _element, _element_1, _element_2 in iterator do
	local _binding = { _element, _element_1, _element_2 }
	local first = _binding[1]
	local rest = table.move(_binding, 2, #_binding, 1, {})
	print(first, rest)
end
return nil
-- CASE 11
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _binding, last = values()
local first = _binding[1]
local rest = table.move(_binding, 2, #_binding, 1, {})
print(first, rest, last)
return nil
-- CASE 12
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(source)
	local first = source[1]
	local rest = table.move(source, 2, #source, 1, {})
	return rest
end
return nil
-- CASE 13
-- Compiled with roblox-ts v3.0.0-dev-d850993
local key = "a"
local source = {
	b = 2,
}
local function fallback()
	key = "b"
	return 10
end
local _key = key
local value = source[_key]
if value == nil then
	value = fallback()
end
local _rest = {}
for _key_1, _value in source do
	if _key_1 ~= _key then
		_rest[_key_1] = _value
	end
end
local rest = _rest
print(value, rest)
return nil
-- CASE 14
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function values()
	return TS.generator(function()
		coroutine.yield(1)
		return 99
	end)
end
local _binding = values()
local _next = _binding.next
local _result = _next()
local _done = _result.done
local first = if _done then nil else _result.value
local _value
if not _done then
	local _result_1 = _next()
	_done = _result_1.done
	_value = if _done then nil else _result_1.value
end
local second = _value
if second == nil then
	second = 7
end
local _rest = {}
if not _done then
	local _length = 0
	while true do
		local _result_1 = _next()
		if _result_1.done then
			break
		end
		_length += 1
		_rest[_length] = _result_1.value
	end
end
local rest = _rest
print(first, second, rest)
return nil
-- CASE 15
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(source)
	local _key
	local _value
	_key, _value = next(source, _key)
	local _done = _key == nil
	local first = if _done then nil else { _key, _value }
	return first
end
return nil
-- CASE 16
-- Compiled with roblox-ts v3.0.0-dev-d850993
for _k, _v in {
	a = 42,
} do
	local _binding = { _k, _v }
	local key = _binding[1]
	local rest = table.move(_binding, 2, #_binding, 1, {})
	print(key, rest)
end
return nil
-- CASE 17
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(source)
	local _key
	local _value
	_key, _value = next(source, _key)
	local _done = _key == nil
	local _consumed = {}
	if _key ~= nil then
		_consumed[_key] = true
	end
	local first = if _done then nil else { _key, _value }
	if not _done then
		if _key ~= nil and source[_key] == nil then
			_key = nil
		end
		_key = next(source, _key)
		while _key ~= nil and _consumed[_key] do
			_key = next(source, _key)
		end
		_done = _key == nil
	end
	if _key ~= nil then
		_consumed[_key] = true
	end
	local _rest = {}
	if not _done then
		local _length = 0
		while true do
			local _value_1
			if _key ~= nil and source[_key] == nil then
				_key = nil
			end
			_key, _value_1 = next(source, _key)
			while _key ~= nil and _consumed[_key] do
				_key, _value_1 = next(source, _key)
			end
			if _key == nil then
				break
			end
			_length += 1
			_rest[_length] = { _key, _value_1 }
		end
	end
	local rest = _rest
	return rest
end
return nil
-- CASE 18
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value = 0
local tail
local _binding = { 1, 2, 3 }
local _binding_1 = table.move(_binding, 1, #_binding, 1, {})
value = _binding_1[1]
tail = table.move(_binding_1, 2, #_binding_1, 1, {})
print(value, tail)
return nil
-- CASE 19
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(source)
	local _rest = {}
	for _key, _value in source do
		_rest[_key] = _value
	end
	local all = _rest
	local a = source.a
	local _rest_1 = {}
	for _key, _value in source do
		if _key ~= "a" then
			_rest_1[_key] = _value
		end
	end
	local tail = _rest_1
	local first = source.a
	local second = source.b
	local _rest_2 = {}
	local _extracted = {
		a = true,
		b = true,
	}
	for _key, _value in source do
		if not _extracted[_key] then
			_rest_2[_key] = _value
		end
	end
	local last = _rest_2
	return { all, tail, last }
end
return nil
-- CASE 20
-- Compiled with roblox-ts v3.0.0-dev-d850993
local target = { {
	a = 0,
} }
local index = 0
local _binding = {
	a = 42,
}
local _original = index
index += 1
local _rest = {}
for _key, _value in _binding do
	_rest[_key] = _value
end
target[_original + 1] = _rest
print(target)
return nil
-- CASE 21
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _value = source()
local _done = _value == nil
local first = _value
if not _done then
	local _value_1 = source()
	_done = _value_1 == nil
end
local _rest = {}
if not _done then
	local _length = 0
	while true do
		local _value_1 = source()
		if _value_1 == nil then
			break
		end
		_length += 1
		_rest[_length] = _value_1
	end
end
local rest = _rest
print(first, rest)
return nil
-- CASE 22
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(source)
	local _key
	_key = next(source, _key)
	local _done = _key == nil
	local first = _key
	return first
end
return nil
-- CASE 23
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(source)
	local _key
	_key = next(source, _key)
	local _done = _key == nil
	local _consumed = {}
	if _key ~= nil then
		_consumed[_key] = true
	end
	local _value
	if not _done then
		if _key ~= nil and source[_key] == nil then
			_key = nil
		end
		_key = next(source, _key)
		while _key ~= nil and _consumed[_key] do
			_key = next(source, _key)
		end
		_done = _key == nil
		_value = _key
	end
	if _key ~= nil then
		_consumed[_key] = true
	end
	local second = _value
	if second == nil then
		second = 9
	end
	local _rest = {}
	if not _done then
		local _length = 0
		while true do
			if _key ~= nil and source[_key] == nil then
				_key = nil
			end
			_key = next(source, _key)
			while _key ~= nil and _consumed[_key] do
				_key = next(source, _key)
			end
			if _key == nil then
				break
			end
			_length += 1
			_rest[_length] = _key
		end
	end
	local rest = _rest
	return rest
end
return nil
-- CASE 24
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(source)
	local _iterable = source
	local _iterator = coroutine.wrap(function()
		for _key, _value in _iterable do
			coroutine.yield(_key, _value)
		end
	end)
	local _value = { _iterator() }
	local _done = _value[1] == nil
	local first = if _done then nil else _value
	local _rest = {}
	if not _done then
		local _length = 0
		while true do
			local _value_1 = { _iterator() }
			if _value_1[1] == nil then
				break
			end
			_length += 1
			_rest[_length] = _value_1
		end
	end
	local rest = _rest
	return rest
end
return nil
-- CASE 25
-- Compiled with roblox-ts v3.0.0-dev-d850993
local source = {
	a = 1,
	b = 2,
}
local _binding = source
source = {
	a = 10,
	b = 20,
}
local _ = source
local first = _binding.a
local _rest = {}
for _key, _value in _binding do
	if _key ~= "a" then
		_rest[_key] = _value
	end
end
local rest = _rest
print(first, rest)
return nil
-- CASE 26
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read(source)
	local _matcher = string.gmatch(source, utf8.charpattern)
	local first = _matcher()
	_matcher()
	local _rest = {}
	for _char in _matcher do
		table.insert(_rest, _char)
	end
	local rest = _rest
	return rest
end
return nil
-- CASE 27
-- Compiled with roblox-ts v3.0.0-dev-d850993
local first
local rest
local _iterFunc = string.gmatch("ab", "(.)(.)")
while true do
	local _binding = { _iterFunc() }
	if _binding[1] == nil then
		break
	end
	first = _binding[1]
	rest = table.move(_binding, 2, #_binding, 1, {})
	print(first, rest)
end
return nil
-- CASE 28
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value = 0
local _binding = source
local _rest = {}
local _length = 0
while true do
	local _value = _binding()
	if _value == nil then
		break
	end
	_length += 1
	_rest[_length] = _value
end
local _binding_1 = _rest
value = _binding_1[1]
print(value)
return nil
