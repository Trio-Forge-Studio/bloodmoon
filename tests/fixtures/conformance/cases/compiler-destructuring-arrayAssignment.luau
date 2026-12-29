-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _binding = table.concat({ "a", "b" }, separator)
target().value = _binding
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local serial = 0
local count = 0
local Item
do
	Item = setmetatable({}, {
		__tostring = function()
			return "Item"
		end,
	})
	Item.__index = Item
	function Item.new(...)
		local self = setmetatable({}, Item)
		return self:constructor(...) or self
	end
	function Item:constructor()
		serial += 1
		self.id = serial
	end
	count += 1
	Item.initial = count
end
local before
local _binding = serial
Item.new()
before = _binding
Item.new()
before = count
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local n = 7
local obj = {
	x = 0,
	y = 0,
}
local function change()
	n += 1
	return 9
end
local _binding = n
obj.x, obj.y = _binding, change()
local _binding_1 = n
obj.x, obj.y = 1, _binding_1
return nil
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local n = 1
local obj = {
	x = 0,
}
local function target()
	n += 1
	return obj
end
n = n
target().x = 7
local _binding = n
n = 3
target().x = _binding
local other = 0
local function read()
	return n
end
local _binding_1 = read()
n, other = 3, _binding_1
n, other = other, n
return nil
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
local last
local _binding, _, _binding_1 = values()
target().value, last = _binding, _binding_1
return nil
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
local last
local _binding, _, _binding_1 = values()
target().value, last = _binding, _binding_1
return nil
-- CASE 7
-- Compiled with roblox-ts v3.0.0-dev-d850993
local other
target().value, other = 1, 2
return nil
-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
local a = 0
local b = 1
a, b = if value == nil then 3 else value, 2
a = 5
b = a
local _binding = a
local _binding_1 = { 3 }
a = _binding_1[1]
b = _binding
a, b = b, a
return nil
-- CASE 9
-- Compiled with roblox-ts v3.0.0-dev-d850993
local a = 1
local b = 2
a, b = b, a
return nil
-- CASE 10
-- Compiled with roblox-ts v3.0.0-dev-d850993
local first
local second
first, second = values()
return nil
