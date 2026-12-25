-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What can be called on a class or an interface is kept, and tells how a call is written: whether it
-- gives several values, one with an index, or an array.
local function use(both, lists, mixed, nested, Made)
	local a, b = both(1)
	local _binding = lists(1)
	local c = _binding[1]
	local d = _binding[2]
	local e, f = mixed(1)
	local _binding_1 = mixed("x")
	local g = _binding_1[1]
	local h = _binding_1[2]
	local again = { both(2) }
	local first = (both(3))
	local second = lists(3)[2]
	local _deep = nested(1)
	if _deep ~= nil then
		_deep = _deep(2)
		if _deep ~= nil then
			_deep = _deep:many(3)
		end
	end
	local deep = _deep
	local made = Made.new(1)
	local i, j = made.pair(4)
	local _binding_2 = made.list(4)
	local k = _binding_2[1]
	local l = _binding_2[2]
	return { a, b, c, d, e, f, g, h, again, first, second, deep, i, j, k, l, (select(2, both:many(5))), lists:many(5)[2] }
end
local function either(which)
	local a, b = which(1)
	return b .. tostring(a)
end
local function within(giver)
	local a, b = giver(1)
	return b .. tostring(a)
end
return {
	either = either,
	use = use,
	within = within,
}
