-- Compiled with roblox-ts v3.0.0-dev-d850993
local function text(value)
	print(#value, string.sub(value, 1, 2), `{value}!`, value .. "?")
	for letter in string.gmatch(value, utf8.charpattern) do
		print(letter)
	end
	return if value ~= "" and value then "full" else "empty"
end
local function both(value)
	return if value ~= 0 and value == value and value ~= "" and value then 1 else 2
end
local function count(value)
	local n = 0
	for _, _ in value.all do
		n += 1
	end
	local _exp = n + #value.all
	local _value = value.all[1]
	return _exp + (if _value ~= 0 and _value == _value and _value ~= "" and _value then 1 else 0)
end
local function named(from, key, value)
	return string.upper(value)
end
print(text("abc"), text(""), both("a"), both(0), count({
	all = { 1, 2 },
}))
return nil
