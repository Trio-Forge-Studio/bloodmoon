-- Compiled with roblox-ts v3.0.0-dev-d850993
local a = "x"
local b = "x"
local o = {
	a = 1,
	b = "s",
	c = { 1, 2, "z" },
	d = {
		e = true,
	},
	f = function()
		return 1
	end,
	g = nil,
}
local t = { 1, "a", {
	k = 1,
} }
local t2 = { 1, 2 }
local neg = -1
local tpl = `a{1}`
local e = {}
local _array = {}
local _length = #_array
local _tLength = #t
table.move(t, 1, _tLength, _length + 1, _array)
_length += _tLength
_array[_length + 1] = 3
local s = _array
local _object = table.clone(o)
setmetatable(_object, nil)
_object.z = 1
local so = _object
local paren = "q"
local cond = { if true then 1 else 2, "a" }
local n = 5
local v = { n, {
	n = n,
} }
local x = "a"
local k = "a"
for _, i in t2 do
	print(i)
end
print(a, b, o.a, o.c[1], t[1], t[2], t[3].k, neg, tpl, e, s, so, paren, cond, v, x, k, #t, #o.c, o.f())
local p = t[1]
local q = t[2]
print(p, q)
local d = o.d
print(d.e)
local sat = {
	a = 1,
	b = "x",
}
print(sat.a, sat.b)
local sat2 = { 1, 2 }
print(sat2[1])
local sat3 = {
	d = "l",
}
local dd = sat3.d
print(dd)
local fsat = (function(x)
	return x + 1
end)
print(fsat(1))
local ro = t2
print(ro)
local cs = {
	a = "l",
	b = { "r" },
}
print(cs.b[1])
local E
do
	local _inverse = {}
	E = setmetatable({}, {
		__index = _inverse,
	})
	E.A = 0
	_inverse[0] = "A"
end
local en = { E.A }
print(en[1])
return nil
