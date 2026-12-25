-- Compiled with roblox-ts v3.0.0-dev-d850993
-- An interface that adds nothing to a type written in place is taken where an index signature is
-- asked for.
local theme = {
	name = "dark",
	fonts = {
		small = 1,
		large = 2,
	},
}
local origin = {
	x = 3,
	y = 4,
}
local function fontOf(sheet, size)
	local _condition = sheet.fonts[size]
	if _condition == nil then
		_condition = 0
	end
	return _condition
end
local function total(values)
	local sum = 0
	for _, value in pairs(values) do
		sum += value
	end
	return sum
end
local function read()
	return { fontOf(theme, "small"), fontOf(theme, "large"), total(origin), total(theme.fonts) }
end
return {
	read = read,
}
