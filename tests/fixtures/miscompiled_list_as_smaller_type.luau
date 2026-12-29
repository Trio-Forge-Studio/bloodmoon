-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A list, a text or a map goes where a type asks for only one of its methods. Behind that type nothing says what it is.
local count = function(value)
	return value:size()
end
local list = { 1, 2 }
local pushes = list
local counted = pcall(function()
	return count(list)
end)
print("a list:", counted)
local text = pcall(function()
	return count("abc")
end)
print("a text:", text)
local map = pcall(function()
	return count({
		a = 1,
	})
end)
print("a map:", map)
local pushed = pcall(function()
	return pushes:push(3)
end)
print("push:", pushed, #list)
-- An object of the program's own has the method.
print("an object:", count({
	size = function()
		return 4
	end,
}))
-- The type of the list itself says what it is.
local own = function(value)
	return #value
end
print("its own type:", own({ 1, 2 }))
return nil
