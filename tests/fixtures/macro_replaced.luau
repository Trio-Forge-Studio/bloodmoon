-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A method that is written out where it is called stays the library's, also when the program puts another in its place.
local list = { 1 }
list.push = function(self)
	return 12
end
table.insert(list, 2)
print("replaced:", #list)
return nil
