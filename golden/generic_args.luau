-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Generic functions passed on, and what a call says of its literals.
local size = function(x, extra)
	return #x
end
local sizes = map(size)({ "a", "bc" })
local function wrap(value)
	return { value }
end
local load = TS.async(function()
	local found = TS.Promise.resolve("a"):andThen(wrap)
	local names = TS.await(found)
	local same = TS.await(found:andThen():andThen(function(list)
		return list[1]
	end))
	return { names, same }
end)
put({
	kept = "y",
	value = "done",
})
local loader = TS.async(function()
	return load():andThen(function(all)
		return #all == 2
	end)
end)
local steps = function()
	return TS.generator(function()
		coroutine.yield(function(n)
			return `{n + 1}`
		end)
	end)
end
local both = { 1 }
return {
	sizes = sizes,
	loader = loader,
	steps = steps,
	both = both,
	Hidden = Hidden,
}
