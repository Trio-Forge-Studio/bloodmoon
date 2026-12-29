-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A `LuaTuple` is several values in Luau, and an array in JavaScript.
local function two()
	return "a", 2
end
local first, second = two()
print(first, second, (select(2, two())), #{ two() })
local kept = { two() }
print(kept)
-- Behind a type that does not say so, only Luau sees that there are several.
local hidden = two
print((hidden()))
local one = hidden()
print(one)
print(type(one) == "table")
return nil
