-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `Promise.all`, and `await` on what a type parameter stands for.
local pair = TS.async(function(a, b)
	local _binding = TS.await(TS.Promise.all({ a, b }))
	local count = _binding[1]
	local name = _binding[2]
	return `{name} {count + 1}`
end)
-- The types take values that are not promises; the runtime library then throws, so this is not run.
local mixed = TS.async(function(a)
	local _binding = TS.await(TS.Promise.all({ a, "plain", true }))
	local first = _binding[1]
	local second = _binding[2]
	local third = _binding[3]
	return if third then `{first} {second}` else second
end)
local lengths = TS.async(function(names)
	local found = TS.await(TS.Promise.all(names))
	local total = 0
	for _, name in found do
		total += #name
	end
	return total
end)
local function chained(a, b)
	return TS.Promise.all({ a, b }):andThen(function(_param)
		local x = _param[1]
		local y = _param[2]
		return x * y
	end)
end
local together = TS.async(function(...)
	local values = { ... }
	return TS.Promise.all(values)
end)
local identity = TS.async(function(value)
	return TS.await(value)
end)
local read = TS.async(function(from)
	return from.cached
end)
local both = TS.async(function(from)
	local loaded = TS.await(from:load())
	local cached = TS.await(from.cached)
	return { loaded, cached }
end)
local named = TS.async(function(value)
	return string.upper((TS.await(value)).name)
end)
local pick = TS.async(function(from, key)
	local value = TS.await(from[key])
	return {
		key = key,
		value = value,
	}
end)
local use = TS.async(function()
	local all = TS.await(together(TS.Promise.resolve(1), TS.Promise.resolve("a")))
	local one = TS.await(identity(TS.Promise.resolve(2)))
	local picked = TS.await(pick({
		at = TS.Promise.resolve(3),
	}, "at"))
	local list = TS.await(both({
		load = TS.async(function()
			return "x"
		end),
		cached = "y",
	}))
	return `{one + picked.value} {#all} {list[1]} {#list}`
end)
return {
	pair = pair,
	mixed = mixed,
	lengths = lengths,
	chained = chained,
	together = together,
	identity = identity,
	read = read,
	both = both,
	named = named,
	pick = pick,
	use = use,
}
