-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A value that is something else than its type says. JavaScript asks the value itself; Luau is written for what the type says.
local word = function(value)
	return value
end
local none = word(0)
print(if none ~= "" and none then "yes" else "no")
print(not (none ~= "" and none))
local _condition = none
if not (_condition ~= "" and _condition) then
	_condition = "other"
end
print(_condition)
print(none .. tostring(1))
local told = 0
local text = told
print(if text ~= "" and text then "yes" else "no")
-- Asked again, and kept.
local again = none
local _value = type(again) == "string" and again
print(if _value ~= "" and _value then "yes" else "no")
return nil
