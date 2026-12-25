-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A literal asked to be both of two things at once, some pairs of which nothing can be: their `d` is a
-- number and a boolean. Such a pair has no properties to tell it by, so it is left in, and says what the
-- parameters of the functions are.
local function both(what)
	return what
end
local first = both({
	kind = "y",
	d = 1,
	c = function(v)
		return print(v + 1)
	end,
})
local second = both({
	d = 1,
	c = function(v)
		return print(v + 2)
	end,
})
local function checked(what)
	return what
end
local third = checked({
	kind = "y",
	d = 1,
	c = function(v)
		return print(v + 3)
	end,
})
-- The same among many: what they disagree on may be a name the literal has not.
local function many(what)
	return what
end
local fourth = many({
	kind = "y",
	d = 1,
	c = function(v)
		return print(v + 4)
	end,
})
local function run()
	first.c(1)
	second.c(1)
	third.c(1)
	fourth.c(1)
end
return {
	run = run,
}
