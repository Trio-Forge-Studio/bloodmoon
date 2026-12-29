-- Compiled with roblox-ts v3.0.0-dev-d850993
local conf = {
	d = "l",
	list = { 1, 2 },
	f = function(x)
		return `{x}`
	end,
	opt = {
		t = "a",
	},
}
print(conf.f(1), conf.list[2], conf.opt.t)
local c2 = {
	d = "r",
	list = { 1 },
	f = function(x)
		return `n{x}`
	end,
}
print(c2.d)
local c3 = {
	d = "l",
	list = { 1, 2 },
	f = function(x)
		return "a"
	end,
}
print(c3.d, c3.list, c3.f)
local n = 3
local id = "u"
local key = `k{n}`
print(key)
local both = `{id}-{n}`
print(both)
local known = `a{"b"}{3}`
print(known)
local mutableKnown = `a{"b"}`
print(mutableKnown)
local _object = {
	a = { `x{n}`, { 1, true } },
}
for _k, _v in {
	z = "s",
} do
	_object[_k] = _v
end
function _object:m()
	return 1
end
local nested = _object
print(nested.a, nested.z, nested:m())
local _object_1 = table.clone(nested)
setmetatable(_object_1, nil)
local spread = _object_1
spread.z = "q"
print(spread)
local arr = {}
local _array = { 0 }
local _length = #_array
local _arrLength = #arr
table.move(arr, 1, _arrLength, _length + 1, _array)
_length += _arrLength
_array[_length + 1] = "e"
local sp = _array
print(sp)
local _array_1 = {}
local _length_1 = #_array_1
table.move(arr, 1, #arr, _length_1 + 1, _array_1)
local spr = _array_1
print(spr)
local pairs1 = { { "a", 1 }, { "b", 2 } }
for _, _binding in pairs1 do
	local k = _binding[1]
	local v = _binding[2]
	print(k, v)
end
local nm = "b"
print(nm)
local lookup = {
	one = 1,
	two = 2,
}
local val = 2
print(val, lookup[if nm == "b" then "two" else "one"])
local roles = { "admin", "user" }
local function is(r)
	return r == "admin"
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#roles)
for _k, _v in roles do
	_newValue[_k] = is(_v, _k - 1, roles)
end
-- ▲ ReadonlyArray.map ▲
print(_newValue, table.find(roles, "user") ~= nil, (table.find(roles, "admin") or 0) - 1)
local w = {
	a = 1,
}
print(w)
local tt = `k{n}`
print(tt)
print(lit(`a{n}`), lit("q"))
local num = 1
print(num)
local En
do
	local _inverse = {}
	En = setmetatable({}, {
		__index = _inverse,
	})
	En.A = 0
	_inverse[0] = "A"
	En.B = 1
	_inverse[1] = "B"
end
local ea = En.A
local eo = {
	e = En.B,
}
print(ea, eo.e)
local un = nil
local uo = {
	u = un,
	n = if n > 1 then "a" else "b",
}
print(uo.n, uo.u)
local fnn = function()
	return { "a", 1 }
end
local _binding = fnn()
local fa = _binding[1]
local fb = _binding[2]
print(fa, fb)
local deep = {
	a = {
		b = {
			c = { {
				d = 1,
			} },
		},
	},
}
print(deep.a.b.c[1].d)
local sh = "short"
local so = {
	sh = sh,
	n = n,
}
print(so.sh, so.n)
local cb = { function(x)
	return x
end, {
	f = function(self, y)
		return y
	end,
} }
print(cb[1](1), cb[2]:f("a"))
local mm = {
	a = 1,
}
print(mm)
return nil
