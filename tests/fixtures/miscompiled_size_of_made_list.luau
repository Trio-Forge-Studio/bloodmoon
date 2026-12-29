-- Compiled with roblox-ts v3.0.0-dev-d850993
-- An interface made of a list's type, with a `size` of its own: the call is taken for one of a method that the list has.
local list = { 2, 3 }
print((pcall(function()
	return list:size()
end)))
print(#list)
return nil
