-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
-- Shrunk from changed fixtures: what object literals become in a variable, forms around what is
-- called, and names used where they are declared.
-- ---- Literals in a union ----
local list = { {
	a = 1,
}, {} }
print(list[1].a)
local asked = list
local both = if c then {
	a = {
		b = 1,
	},
} else {
	a = {
		d = 1,
	},
	e = 2,
}
print(both.e, both.a.b, both.a.d)
local function either()
	return if c then {
		a = 1,
	} else {
		b = 2,
	}
end
local held = either()
if held.a ~= nil then
	print(held.a + 1, held.b)
end
local _result
if c then
	_result = {
		b = 1,
	}
else
	local _object = table.clone(o)
	setmetatable(_object, nil)
	_result = _object
end
local mixed = _result
print(mixed.b)
local _object = table.clone(({ {}, {
	e = 1,
} })[2])
setmetatable(_object, nil)
local spread = _object
print(spread.e)
print((maybe().o or {}).name)
local _object_1 = table.clone({
	x = 1,
})
setmetatable(_object_1, nil)
_object_1.x = 2
local _spread = ({ {}, point })[2]
if _spread ~= 0 and _spread == _spread and _spread ~= "" and _spread then
	for _k, _v in _spread do
		_object_1[_k] = _v
	end
end
local over = _object_1
print(over, asked)
exports.q = ({ {} })[2].q
if exports.q == nil then
	exports.q = 2
end
-- ---- Around what is called ----
print(v2:mul(3))
xs:push(3)
print(made.kind.new(3))
local function pair()
	return 1, "a"
end
-- ---- Before and inside a declaration ----
local Late
do
	local _inverse = {}
	Late = setmetatable({}, {
		__index = _inverse,
	})
	Late["a\\b"] = 0
	_inverse[0] = "a\\b"
	Late['c"d'] = 1
	_inverse[1] = 'c"d'
end
local late
print(late)
local Bar
local _class
do
	_class = setmetatable({}, {
		__tostring = function()
			return "Anonymous"
		end,
	})
	_class.__index = _class
	function _class.new(...)
		local self = setmetatable({}, _class)
		return self:constructor(...) or self
	end
	function _class:constructor()
		self.n = 1
		self[1] = 1
	end
	function _class:make()
		return Bar
	end
	function _class:twice()
		return Bar.new():make()
	end
end
Bar = _class
print(Bar:twice())
local after
print((function()
	return function()
		return after
	end
end)()())
after = 1
local second, first
local _binding = {}
local first = _binding[1]
if first == nil then
	first = function()
		return second
	end
end
second = _binding[2]
if second == nil then
	second = function()
		return first
	end
end
print(first, second)
-- ---- Tests of an enum that is exported ----
local Level
local Level
do
	local _inverse = {}
	Level = setmetatable({}, {
		__index = _inverse,
	})
	Level.Low = 0
	_inverse[0] = "Low"
	Level.High = 1
	_inverse[1] = "High"
	local _value = if Level.High then 7 else 8
	Level.Top = _value
	_inverse[_value] = "Top"
end
print(if Level.High then 1 else 2)
local both2 = {
	f = function()
		return 1
	end,
}
print(both2.f and both2.f)
-- ---- Reading what is changed ----
local one = 1
one += 1
one = one + 1
one = bit32.lshift(one, 1)
held2.a += 1
held2.s ..= "q"
local some = 1
some ^= 2
if some then
	some = 1
end
print(one, some)
if mix ~= 0 and mix == mix and mix ~= "" and mix then
	print(3)
end
print(if upper ~= "" and upper then 1 else 2)
local sure = 1
if sure == nil then
	sure = sure or 1
end
if unsure ~= "" and unsure then
	unsure = string.upper(unsure)
end
if unsure == nil then
	unsure = unsure or "a"
end
local _value = xs[({})[2] + 1]
if _value ~= 0 and _value == _value and _value then
	print(sure, unsure)
end
-- ---- What "!" makes of a value that is known ----
local yes = not false
local no = not 1
no = true
local none = not table
print(yes, no, none, if not table then 1 else 2, { not (0 ~= 0 and 0 == 0 and 0) })
if wide.a == 1 then
	wide.a += 1
end
exports.pair = pair
exports.Level = Level
return exports
