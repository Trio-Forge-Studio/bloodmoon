-- Compiled with roblox-ts v3.0.0-dev-d850993
local a = function(x, ...)
	local y = { ... }
	return x
end
local b = function(...)
	local x = { ... }
	return x
end
local function c(...)
	local x = { ... }
end
local d = function(...)
	local x = { ... }
	return 1
end
local e = function(a, b)
	return a
end
local f = {}
local g = function(...)
	local x = { ... }
	return x
end
local h = function(...)
	local _param = { ... }
	local a = _param[1]
	local b = table.move(_param, 2, #_param, 1, {})
	return a
end
local i = function(a, _, c)
	return a
end
local j = function(...)
	local x = { ... }
	return x
end
local k = {
	a = a,
	b = b,
	c = c,
	m = function(self, ...)
		local x = { ... }
	end,
}
local l = function(...)
	local x = { ... }
	return x
end
local function n(call)
	return call
end
return {
	c = c,
	n = n,
	a = a,
	b = b,
	d = d,
	e = e,
	f = f,
	g = g,
	h = h,
	i = i,
	j = j,
	k = k,
	l = l,
}
