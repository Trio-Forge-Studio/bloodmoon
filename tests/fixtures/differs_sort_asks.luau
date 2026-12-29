-- Compiled with roblox-ts v3.0.0-dev-d850993
-- How often `sort` calls its function, and with which two, is nobody's promise. The order that comes out is one.
local list = { 5, 3, 8, 1, 9, 2, 7 }
local asked = {}
table.sort(list, function(a, b)
	table.insert(asked, `{a}{b}`)
	return a < b
end)
print(table.concat(asked, " "))
print(table.concat(list, " "))
-- This function says of each two that both of them come first.
local sorted = pcall(function()
	local _exp = { 1, 2, 3, 1 }
	table.sort(_exp, function()
		return true
	end)
	return _exp
end)
print("goes on:", sorted)
return nil
