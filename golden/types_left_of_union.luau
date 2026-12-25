-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What is left of a union without the type parameter in it.
local function withKeypad(entry)
	local value = if typeof(entry) == "EnumItem" then entry.Value elseif type(entry) == "string" then Enum.KeyCode.Two.Value else entry
	local code = value
	return if code >= 48 and code <= 57 then code + 208 else 0
end
print(withKeypad("2"))
local function shorter(value)
	local size = value
	local text = value
	return if size > 3 then size * 2 else #text
end
print(shorter(5))
return nil
