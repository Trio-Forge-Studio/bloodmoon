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
-- Things that are told apart by a name of their own, as the members of an enum are, on both sides: nothing can
-- be two of them, and something can be the same one twice.
local function binds(all)
	return all
end
local item = function(id)
	return {
		id = id,
		owner = "items",
	}
end
local bound = binds({
	jump = item(3),
	move = {
		key = item(4),
		change = function(by)
			return print(by + 5)
		end,
	},
	turn = {
		up = item(5),
		down = item(6),
		told = function(by)
			return print(string.upper(by))
		end,
	},
})
local function run()
	first.c(1)
	second.c(1)
	third.c(1)
	fourth.c(1)
	bound.move.change(1)
	bound.turn.told("told")
	print(bound.jump.id, bound.turn.up.id)
end
return {
	run = run,
}
