-- Compiled with roblox-ts v3.0.0-dev-d850993
local function isObject(value)
	if typeof(value) ~= "table" then
		return false
	end
	local z = value.z
	if z == "x" then
		if value[1] ~= "b" then
			return false
		end
	elseif z == "y" then
		if value["1"] ~= "a" then
			return false
		end
	else
		return false
	end
	return true
end
local function isNamed(value)
	if typeof(value) ~= "table" then
		return false
	end
	local kind = value.kind
	if kind == "a" then
		local n = value.n
		if not (typeof(n) == "number" and n % 1 == 0 and n >= 0 and n <= 255) then
			return false
		end
	elseif kind == "b" then
		if typeof(value.s) ~= "string" then
			return false
		end
	else
		return false
	end
	return true
end
-- Types that say one thing in two ways, and answers that hang on neither's place.
local function check(value, wanted, isRight)
	assert(isRight(value) == wanted, `{value}`)
end
-- `1` and `"1"` are two keys for Luau. So they are no tag together, and `z` tells these two apart.
for _, isRight in { function(v)
	return isObject(v)
end, function(v)
	return isObject(v)
end } do
	check({
		["1"] = "a",
		z = "y",
	}, true, isRight)
	check({
		[1] = "b",
		z = "x",
	}, true, isRight)
	check({
		[1] = "a",
		z = "y",
	}, false, isRight)
	check({
		["1"] = "b",
		z = "x",
	}, false, isRight)
end
-- The name of a field from an enum is a string as any other, also of the field that tells objects apart.
local Key = {
	Kind = "kind",
}
check({
	kind = "a",
	n = 1,
}, true, function(v)
	return isNamed(v)
end)
check({
	kind = "b",
	s = "x",
}, true, function(v)
	return isNamed(v)
end)
check({
	kind = "b",
	n = 1,
}, false, function(v)
	return isNamed(v)
end)
-- A limit that no number reaches.
check(0, true, function(v)
	return typeof(v) == "number" and v >= 0 and v <= 1.7976931348623157e+308
end)
check(1e300, true, function(v)
	return typeof(v) == "number" and v >= 0 and v <= 1.7976931348623157e+308
end)
check(-1, false, function(v)
	return typeof(v) == "number" and v >= 0 and v <= 1.7976931348623157e+308
end)
check(math.huge, false, function(v)
	return typeof(v) == "number" and v >= 0 and v <= 1.7976931348623157e+308
end)
check(5, true, function(v)
	return typeof(v) == "number" and v >= -1.7976931348623157e+308 and v <= 5
end)
check(6, false, function(v)
	return typeof(v) == "number" and v >= -1.7976931348623157e+308 and v <= 5
end)
-- Two kinds of number at once: what fits both.
for _, isRight in { function(v)
	return typeof(v) == "number" and v % 1 == 0 and v >= 0 and v <= 255
end, function(v)
	return typeof(v) == "number" and v % 1 == 0 and v >= 0 and v <= 255
end, function(v)
	return typeof(v) == "number" and v % 1 == 0 and v >= 0 and v <= 255
end } do
	check(255, true, isRight)
	check(256, false, isRight)
	check(1.5, false, isRight)
end
check(127, true, function(v)
	return typeof(v) == "number" and v % 1 == 0 and v >= 0 and v <= 127
end)
check(-1, false, function(v)
	return typeof(v) == "number" and v % 1 == 0 and v >= 0 and v <= 127
end)
return nil
