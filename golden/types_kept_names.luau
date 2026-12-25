-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A name beside `string`, and what an `as` makes of each of the two.
local chosen = "volume"
local settings = {
	volume = 3,
	title = "x",
}
print(chosen, settings.volume + 1, settings[chosen])
-- The keys of what is left once one half of a union cannot be.
local round = {
	shape = "round",
	radius = "2",
}
local square = {
	shape = "square",
	side = "3",
}
print(#round.radius, square.side .. square.shape)
-- Bounds that lead back to themselves through a condition.
if settings.volume > 5 then
	print(noSame({
		main = value("test"),
		other = value("test2"),
	}))
end
return nil
