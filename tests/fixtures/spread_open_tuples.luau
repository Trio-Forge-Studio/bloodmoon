-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Spreading a tuple whose end is open, into parameters and what is past them.
local log = function(go, event)
	print(event)
	return function(name, ...)
		local args = { ... }
		return go(name, unpack(args))
	end
end
local function direct(f, args, list)
	f(unpack(args))
	f("a", unpack(args))
	f("a", unpack(list))
end
local function both(f, args)
	f(unpack(args))
end
return {
	direct = direct,
	both = both,
	log = log,
}
