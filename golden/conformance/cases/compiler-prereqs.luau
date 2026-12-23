-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local values = { 1, 2, 3 }
local Example
do
	Example = setmetatable({}, {
		__tostring = function()
			return "Example"
		end,
	})
	Example.__index = Example
	function Example.new(...)
		local self = setmetatable({}, Example)
		return self:constructor(...) or self
	end
	function Example:constructor(other)
		if other == nil then
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			other = _result
		end
		self.other = other
		-- ▼ Array.pop ▼
		local _length = #values
		local _result = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		self.value = _result
	end
end
print(Example.new(10), Example.new())
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local index = 0
local arg = 0
local _result = callbacks
if _result ~= nil then
	local _original = index
	index += 1
	_result = _result[_original + 1]
	if _result ~= nil then
		arg += 1
		_result = _result(arg)
	end
end
local result = _result
print(result)
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local key = 0
key += 1
local methods = {
	[key] = TS.async(function(self) end),
}
local other = 0
local factories = { function()
	other += 1
	return {
		[other] = function(self) end,
	}
end }
local _key = other
local row = {
	[_key] = factories[1](),
}
return nil
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local key = 1
local saved = key
local scores = { 1, 3 }
local function step()
	local _original = key
	key += 1
	return _original
end
local _key = key
local row = {
	[_key] = (table.find(scores, step()) or 0) - 1,
}
local _key_1 = key
local map = {
	[0] = 10,
	[_key_1] = step(),
	[4] = 20,
}
local stable = {
	[saved] = step(),
	[key] = key + 1,
}
local stableMap = {
	[saved] = step(),
	[key] = key + 1,
}
return nil
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
local first = { 1, 2 }
local second = { 3, 4 }
local _result = values
if _result ~= nil then
	local _arg0 = function()
		local _result_1
		if enabled then
			-- ▼ Array.pop ▼
			local _length = #first
			local _result_2 = first[_length]
			first[_length] = nil
			-- ▲ Array.pop ▲
			_result_1 = _result_2
		else
			-- ▼ Array.pop ▼
			local _length = #second
			local _result_2 = second[_length]
			second[_length] = nil
			-- ▲ Array.pop ▲
			_result_1 = _result_2
		end
		return _result_1
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_result)
	for _k, _v in _result do
		_newValue[_k] = _arg0(_v, _k - 1, _result)
	end
	-- ▲ ReadonlyArray.map ▲
	_result = _newValue
end
local result = _result
print(result)
return nil
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
local values = { 1, 2, 3 }
local function read(_param)
	local value = _param.value
	if value == nil then
		-- ▼ Array.pop ▼
		local _length = #values
		local _result = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		value = _result
	end
	local _rest = {}
	for _key, _value in _param do
		if _key ~= "value" then
			_rest[_key] = _value
		end
	end
	local rest = _rest
	return { value, rest.other }
end
print(read({
	other = 4,
}), read({
	value = 5,
	other = 6,
}))
return nil
-- CASE 7
-- Compiled with roblox-ts v3.0.0-dev-d850993
local values = { 1, 2, 3 }
local function read(enabled)
	if enabled then
		return 0
	else
		-- ▼ Array.pop ▼
		local _length = #values
		local _result = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		if _result == 3 then
			-- ▼ Array.pop ▼
			local _length_1 = #values
			local _result_1 = values[_length_1]
			values[_length_1] = nil
			-- ▲ Array.pop ▲
			return _result_1
		end
	end
	-- ▼ Array.pop ▼
	local _length = #values
	local _result = values[_length]
	values[_length] = nil
	-- ▲ Array.pop ▲
	return _result
end
print((read(true)), (read(false)))
return nil
-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
local dest = { 0 }
local function write(slot, second)
	for _, _v in { 1, 2 } do
		local _exp = dest
		_exp[slot() + 1] = _v
		dest = second
	end
	for _, _v in { 1, 2 } do
		dest[1] = _v
		dest = second
	end
end
return nil
-- CASE 9
-- Compiled with roblox-ts v3.0.0-dev-d850993
local bounds = { 2 }
local dest = { 0, 0 }
local index = 0
-- ▼ Array.pop ▼
local _length = #bounds
local _result = bounds[_length]
bounds[_length] = nil
-- ▲ Array.pop ▲
for _v = 1, _result do
	local _original = index
	index += 1
	dest[_original + 1] = _v
end
return nil
-- CASE 10
-- Compiled with roblox-ts v3.0.0-dev-d850993
local values = { 1, 2, 3 }
local checks = 0
local increments = 0
do
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			increments += 1
		else
			_shouldIncrement = true
		end
		checks += 1
		local _condition = checks < 4
		if _condition then
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			_condition = _result ~= nil
		end
		if not _condition then
			break
		end
		if checks == 2 then
			continue
		end
		print(checks)
	end
end
print(checks, increments)
return nil
-- CASE 11
-- Compiled with roblox-ts v3.0.0-dev-d850993
local count = 0
local function primitive(self, other)
	local _original = count
	count += 1
	print(self == other, _original)
end
local function compare(self, other)
	local _exp = self == other
	local _original = count
	count += 1
	print(self, _exp, _original)
end
return nil
-- CASE 12
-- Compiled with roblox-ts v3.0.0-dev-d850993
local values = { 1, 2, 3 }
-- keep this comment before the hoist and temporary
local later
-- ▼ Array.pop ▼
local _length = #values
local _result = values[_length]
values[_length] = nil
-- ▲ Array.pop ▲
local read = { function()
	return later
end, _result }
later = 4
print(read, later)
return nil
-- CASE 13
-- Compiled with roblox-ts v3.0.0-dev-d850993
local values = { 1, 2, 3 }
local Example = {}
do
	local _container = Example
	-- ▼ Array.pop ▼
	local _length = #values
	local _result = values[_length]
	values[_length] = nil
	-- ▲ Array.pop ▲
	local value = _result
	_container.value = value
	local function read()
		-- ▼ Array.pop ▼
		local _length_1 = #values
		local _result_1 = values[_length_1]
		values[_length_1] = nil
		-- ▲ Array.pop ▲
		return _result_1
	end
	_container.read = read
end
print(Example.value, (Example.read()))
return nil
-- CASE 14
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local values = { 1, 2, 3, 4 }
local function read(enabled)
	local _exitType, _returns = TS.try(function()
		if enabled then
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			-- ▼ Array.pop ▼
			local _length_1 = #values
			local _result_1 = values[_length_1]
			values[_length_1] = nil
			-- ▲ Array.pop ▲
			return TS.TRY_RETURN, table.pack(_result, _result_1)
		end
		-- ▼ Array.pop ▼
		local _length = #values
		local _result = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		error(_result)
	end, function(error)
		-- ▼ Array.pop ▼
		local _length = #values
		local _result = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		return TS.TRY_RETURN, table.pack(error, _result)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
print({ read(true) })
print({ read(false) })
return nil
