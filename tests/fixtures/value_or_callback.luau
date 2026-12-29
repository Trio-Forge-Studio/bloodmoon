-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `C | ((value: V) => C)` says what the function is given while nothing is known of `C`.
local state = "idle"
local box = {
	name = "crate",
	w = 2,
}
local function either(value, made)
	return if type(made) == "function" then (made(value)) else made
end
local size = either(state, function(s)
	return #s
end)
local width = either(box, function(b)
	return b.w
end) + 1
local plain = either(state, 3) + 1
local function field(value, made)
	return either(value, made.it)
end
local upper = field(state, {
	it = function(s)
		return string.upper(s)
	end,
})
local function each(value, made)
	local all = {}
	for _, key in { "name", "double", "two" } do
		all[key] = either(value, made[key])
	end
	return all
end
local all = each(box, {
	name = function(b)
		return #b.name
	end,
	double = function(b)
		return 2 * b.w
	end,
	two = 2,
})
local sum = all.name + all.double + all.two
local function bounded(value, made)
	return if type(made) == "function" then (made(value)).it else made
end
local wide = bounded(state, function(s)
	return {
		it = #s,
	}
end)
-- The same with `any` in the place of `unknown`
local function loose(value, made)
	either(value, made)
	return value
end
local kept = loose(state, function(s)
	return print(#s)
end)
return {
	size = size,
	width = width,
	plain = plain,
	upper = upper,
	sum = sum,
	wide = wide,
	kept = kept,
}
