-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function truthy(value)
	return not not (value ~= 0 and value == value and value)
end
return {
	truthy = truthy,
}
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function truthy(value)
	return not not (value ~= "" and value)
end
return {
	truthy = truthy,
}
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function truthy(value)
	return not not (value ~= 0 and value == value and value ~= "" and value)
end
return {
	truthy = truthy,
}
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function truthy(value)
	return not not value
end
return {
	truthy = truthy,
}
