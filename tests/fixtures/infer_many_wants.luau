-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Literals that are asked to be one of many types and one of many others at once. What counts is
-- only what those say of the names the literal has, or leaves out.
local function take(what)
	return what
end
local one = take({
	size = 1,
	told = function(name)
		return print(#name)
	end,
})
local two = take({
	width = 2,
	size = 3,
	told = function(name)
		return print(string.upper(name))
	end,
})
local three = take({
	size = 4,
	change = function(by)
		return print(by + 1)
	end,
})
local four = take({
	told = function(name)
		return print(name)
	end,
	width = 20,
})
-- The kind tells which of them it is, and leaving out the other one does too.
local function draw(what)
	return what
end
local first = draw({
	kind = "a",
	at = 5,
	use = function(value)
		return print(value + 1)
	end,
	show = function(value)
		return print(not value)
	end,
})
local second = draw({
	kind = "b",
	level = 7,
	use = function(value)
		return print(#value)
	end,
})
-- One literal inside another, checked property by property.
local function bind(all)
	return all
end
local bound = bind({
	left = {
		size = 9,
		change = function(by)
			return print(by)
		end,
	},
	right = {
		size = 11,
		width = 12,
	},
})
local nine = bound.left.size
local function run()
	one.told("one")
	two.told("two")
	print(two.width)
	four.told("four")
	first.show(false)
	print(nine, bound.right.size)
	bound.left.change(9)
end
return {
	run = run,
}
