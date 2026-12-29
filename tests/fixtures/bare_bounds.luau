-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A type parameter whose bound names no property: 0, NaN and "" can be such a value, and are false. Each stands alone,
-- so nothing else asks what the bound is.
local function whole(value)
	if value ~= 0 and value == value and value ~= "" and value then
		return "yes"
	end
	return "no"
end
local function perhaps(value)
	return if value ~= 0 and value == value and value ~= "" and value then "yes" else "no"
end
local function joined(value)
	return not (value ~= 0 and value == value and value ~= "" and value)
end
local function reached(value)
	return if value ~= 0 and value == value and value ~= "" and value then "yes" else "no"
end
local function lent(value)
	return if value ~= 0 and value == value and value ~= "" and value then "yes" else "no"
end
local function mapped(value, other)
	return { if value ~= 0 and value == value and value ~= "" and value then "yes" else "no", other ~= nil }
end
local function either(value)
	return if value ~= 0 and value == value and value ~= "" and value then "yes" else "no"
end
-- One that names a property is a table.
local function named(value)
	return if value then "yes" else "no"
end
return {
	whole = whole,
	perhaps = perhaps,
	joined = joined,
	reached = reached,
	lent = lent,
	mapped = mapped,
	either = either,
	named = named,
}
