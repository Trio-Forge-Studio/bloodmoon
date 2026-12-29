-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- How often `sort` calls its function, and with which two, is nobody's promise. The order that comes out is one.
local list = { 5, 3, 8, 1, 9, 2, 7 }
local asked = {}
TS.sort(list, function(a, b)
	table.insert(asked, `{a}{b}`)
	return a < b
end)
print(table.concat(asked, " "))
print(table.concat(list, " "))
return nil
