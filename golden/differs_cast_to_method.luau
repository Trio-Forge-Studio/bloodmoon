-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A function that only a cast makes a method. In Luau it gets the object as its first argument.
local shop = {
	buy = function(count)
		return count
	end,
}
local made = {
	buy = function(count)
		return count
	end,
}
local known = {
	buy = function(count)
		return count
	end,
}
print(shop:buy(1))
print(made:buy(2))
print(known.buy(3))
return nil
