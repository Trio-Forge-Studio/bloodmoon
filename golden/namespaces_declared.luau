-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Namespaces that leave nothing at run time.
local n = Lib.a
print(n, Lib.f(n), Lib.Other.q, Lib.later.v, Lib.Deep.E.X, 5)
local t = {
	v = 3,
}
local w = {
	z = 1,
}
Lib.m = "x"
local lib = Lib
print(t, w, lib.f(2))
local v = Outer.Inner.v
print(v)
-- Functions may hold more than themselves.
fun(fun.inner)
local line = { {
	x = 1,
	y = 2,
}, {
	x = 3,
	y = 4,
} }
local lines = { line }
local again = line[1]
print(lines, again)
local speed = 20
speed = 1
print(speed)
local function named()
	return 1
end
local result = named()
print(result)
local Kind
do
	local _inverse = {}
	Kind = setmetatable({}, {
		__index = _inverse,
	})
	Kind.A = 0
	_inverse[0] = "A"
	Kind.B = 1
	_inverse[1] = "B"
end
local kind = Kind.A
print(kind)
return nil
