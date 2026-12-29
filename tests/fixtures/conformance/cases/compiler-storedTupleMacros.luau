-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
table.remove(values, 1)
table.remove(values, 1)
local function discard(optional)
	local _result = optional
	if _result ~= nil then
		table.remove(_result, 1)
	end
	local _result_1 = optional
	if _result_1 ~= nil then
		table.remove(_result_1, 1)
	end
end
return {
	discard = discard,
}
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local present = values.present
local missing = values.missing
return {
	present = present,
	missing = missing,
}
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local first = (table.remove(values, 1))[1]
local _binding = (table.remove(values, 1))
local number = _binding[1]
local text = _binding[2]
return {
	first = first,
	number = number,
	text = text,
}
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local stored = { string.find("abc", "b") }
local first, last = string.find("abc", "b")
return {
	stored = stored,
	first = first,
	last = last,
}
