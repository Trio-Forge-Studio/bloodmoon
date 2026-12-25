-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `in` on a value of a type parameter that a test left a table.
local function nameOf(value)
	if type(value) == "table" and value.name ~= nil then
		local name = value.name
		return if type(name) == "string" then name else "no text"
	end
	return "none"
end
local function hasBoth(value)
	return type(value) == "table" and value.a ~= nil and value.b ~= nil
end
local function isMarked(value)
	return not not value and value.mark ~= nil
end
local function isThere(value)
	return value ~= nil and value.mark ~= nil
end
print(nameOf({
	name = "one",
}), nameOf({
	name = 2,
}), nameOf({}), nameOf(3))
print(hasBoth({
	a = 1,
	b = 2,
}), hasBoth({
	a = 1,
}), hasBoth("ab"))
print(isMarked({
	mark = 1,
}), isMarked({}), isMarked(nil))
print(isThere({
	mark = 1,
}), isThere({}), isThere(nil))
return nil
