-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `sort` without a function: JavaScript goes by the text of each value, and Bloodmoon by `<`, as the types say.
local _exp = { 10, 9, 1, -2 }
table.sort(_exp)
print(table.concat(_exp, " "))
local _exp_1 = { 1.5, 1, 15, 2 }
table.sort(_exp_1)
print(table.concat(_exp_1, " "))
-- Texts come out the same, and with a function there is no difference.
local _exp_2 = { "b", "a", "B" }
table.sort(_exp_2)
print(table.concat(_exp_2, " "))
local _exp_3 = { 10, 9, 1, -2 }
TS.sort(_exp_3, function(a, b)
	return a < b
end)
print(table.concat(_exp_3, " "))
return nil
