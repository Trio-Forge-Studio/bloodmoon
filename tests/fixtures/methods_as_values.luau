-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What roblox-ts lets through of methods read as values: behind a cast, and renamed in a pattern.
local named = {
	name = "Ada",
	greet = function(self)
		return `I am {self.name}`
	end,
	size = function()
		return 3
	end,
	inner = {
		greet = function(self)
			return "inner"
		end,
	},
}
local both = {
	hello = function(self)
		return "both"
	end,
}
local function casts()
	return { type(named.greet) == "function", type(named.greet) == "function", (named.greet) ~= nil }
end
local function renamed()
	local greeting = named.greet
	local measure = named.size
	local _binding = named.inner
	local inside = _binding.greet
	local keyed = named.greet
	return { type(greeting) == "function", measure() == 3, type(inside) == "function", type(keyed) == "function" }
end
local function called()
	return { both:hello(), named:greet(), named.inner:greet() }
end
return {
	casts = casts,
	renamed = renamed,
	called = called,
}
