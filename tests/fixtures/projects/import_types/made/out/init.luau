-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
local a = {
	v = 1,
}
local b = "a"
local c = 2
local d = {
	q = "",
}
local e = function(k, l)
	return k + l
end
local function g(x, y)
	return x.a + y.d
end
local h = 1
local i = 1
local function j(m)
	return m.f() + m.N.x + m.value
end
local function k(x, y)
	return `{x}{y}`
end
local function l(x, y, z)
	return x.p + y.t + z
end
local m = {
	q = "",
}
local n = m
local function o(x, y)
	return x.s .. y.v
end
local p = {
	v = "s",
}
local q = function(x)
	return #x + #x[1].v
end
local r = function(x)
	return x.all[1].next
end
local s = function(x)
	return x
end
exports.t = i
local u = {
	i = i,
	j = { i },
}
exports.v = 1
local w = exports.v
local Fields
do
	Fields = setmetatable({}, {
		__tostring = function()
			return "Fields"
		end,
	})
	Fields.__index = Fields
	function Fields.new(...)
		local self = setmetatable({}, Fields)
		return self:constructor(...) or self
	end
	function Fields:constructor()
		self.one = 1
		self.two = 1
	end
end
local x = Fields.new().one
exports.g = g
exports.j = j
exports.k = k
exports.l = l
exports.o = o
exports.a = a
exports.b = b
exports.c = c
exports.d = d
exports.e = e
exports.h = h
exports.i = i
exports.m = m
exports.n = n
exports.p = p
exports.q = q
exports.r = r
exports.s = s
exports.u = u
exports.w = w
exports.Fields = Fields
exports.x = x
return exports
