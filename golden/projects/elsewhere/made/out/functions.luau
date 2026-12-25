-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local function f(x)
		return x
	end
	local function g(x)
		return x
	end
	_container.g = g
	local o = {
		f = f,
		g = g,
	}
	_container.o = o
end
local M = {}
do
	local _container = M
	local function f(x)
		return x
	end
	local function g(x)
		return x
	end
	_container.g = g
	local o = {
		f = f,
		g = g,
		a = { f },
		u = f,
	}
	_container.o = o
end
local function me(x)
	return {
		me = me,
		x = x,
	}
end
local function gen(x)
	return x
end
local p = N.o
local p2 = M.o
local p3 = {
	N = N.g,
}
local p4 = {
	me = me,
}
local p5 = me
local p6 = {
	gen = gen,
}
local function default(x)
	return x
end
return {
	default = default,
	M = M,
	p = p,
	p2 = p2,
	p3 = p3,
	p4 = p4,
	p5 = p5,
	p6 = p6,
}
