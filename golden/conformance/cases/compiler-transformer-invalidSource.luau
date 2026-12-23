-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @ts-nocheck
callback()
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @ts-nocheck
local function read()
	return self
end
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @ts-nocheck
local N = {}
do
	local _container = N
	local value = 42
	_container.value = value
end
print(N.value)
return nil
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @ts-nocheck
local N = {}
do
	local _container = N
	local value = 42
	_container.alias = alias
	print(alias)
end
return nil
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @ts-nocheck
local N = {}
do
	local _container = N
	local Value
	do
		Value = setmetatable({}, {
			__tostring = function()
				return "Value"
			end,
		})
		Value.__index = Value
		function Value.new(...)
			local self = setmetatable({}, Value)
			return self:constructor(...) or self
		end
		function Value:constructor()
		end
	end
	_container.Value = Value
	local _container = Value
end
print(N)
return exports
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @ts-nocheck
local N = {}
do
	local _container = N
	local function Value()
	end
	_container.Value = Value
	Value.property = 42
	_container.property = property
	local _container = Value
end
print(N)
return exports
