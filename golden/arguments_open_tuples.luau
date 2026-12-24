-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A tuple that goes on, spread among the arguments of a call.
local function first(a, ...)
	local rest = { ... }
	return a + #rest
end
local function whole(...)
	local all = { ... }
	return #all
end
local function pick(a, ...)
	local rest = { ... }
	return if type(a) == "number" then (a + #rest) else "text"
end
local function head(...)
	local list = { ... }
	return math.max(unpack(list))
end
local open = { 4, 5, 6 }
local pair = { 7, 8 }
print(first(unpack(open)), first(unpack(pair)), first(1, unpack(open)), whole(unpack(open)), whole(unpack(pair)), whole(1, unpack(open)))
print(pick(unpack(open)), pick(unpack(pair)), math.max(unpack(open)), math.max(unpack(pair)), math.min(1, unpack(open)), head(9, 2))
return nil
