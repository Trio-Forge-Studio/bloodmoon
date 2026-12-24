-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a union asks of a function when one of its members takes anything.
local both = compose({
	Touched = function(part)
		return print(part.Name)
	end,
}, given)
local told = compose({
	Moved = function(by, from)
		return print(by.X, from.Size)
	end,
}, given)
local held = {
	Touched = function(part)
		return print(part.Name)
	end,
}
local some = {
	Moved = function(by)
		return print(by.Magnitude)
	end,
}
return {
	both = both,
	told = told,
	held = held,
	some = some,
}
