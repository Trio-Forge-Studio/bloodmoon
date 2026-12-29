-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Spreading what is an object for sure, though its type is a mapped type, an enum, a
-- namespace or a class.
local DEFAULT = {
	coins = 0,
	name = "new",
}
local counts = {
	a = 1,
}
local two = {
	a = 1,
	b = 2,
}
local part = {
	coins = 2,
}
local both = {
	coins = 3,
	name = "both",
	level = 9,
}
local function joined(coins)
	local _object = table.clone(DEFAULT)
	setmetatable(_object, nil)
	_object.coins = coins
	return _object
end
print(joined(5).coins, joined(5).name)
local _object = table.clone(counts)
setmetatable(_object, nil)
local _exp = _object.a
local _object_1 = table.clone(two)
setmetatable(_object_1, nil)
local _exp_1 = _object_1.b
local _object_2 = table.clone(part)
setmetatable(_object_2, nil)
local _exp_2 = _object_2.coins
local _object_3 = table.clone(both)
setmetatable(_object_3, nil)
print(_exp, _exp_1, _exp_2, _object_3.level)
local function maybe(given)
	local _object_4 = {}
	if given then
		for _k, _v in given do
			_object_4[_k] = _v
		end
	end
	_object_4.name = "x"
	return _object_4
end
print(maybe().name, maybe({
	coins = 4,
}).coins)
local function keep(t, u, r, p)
	local _object_4 = {}
	if type(t) == "table" then
		for _k, _v in t do
			_object_4[_k] = _v
		end
	end
	local _object_5 = table.clone(u)
	setmetatable(_object_5, nil)
	local _object_6 = table.clone(r)
	setmetatable(_object_6, nil)
	local _object_7 = table.clone(p)
	setmetatable(_object_7, nil)
	return #{ _object_4, _object_5, _object_6, _object_7 }
end
print(keep({}, both, both, {}))
local Kind
do
	local _inverse = {}
	Kind = setmetatable({}, {
		__index = _inverse,
	})
	Kind.First = 0
	_inverse[0] = "First"
	Kind.Second = 1
	_inverse[1] = "Second"
end
local Counter
do
	Counter = setmetatable({}, {
		__tostring = function()
			return "Counter"
		end,
	})
	Counter.__index = Counter
	function Counter.new(...)
		local self = setmetatable({}, Counter)
		return self:constructor(...) or self
	end
	function Counter:constructor()
		self.count = 2
	end
	function Counter:go()
	end
	Counter.start = 1
end
local Names = {}
do
	local _container = Names
	local first = "f"
	_container.first = first
	local function second()
		return 2
	end
	_container.second = second
end
local _object_4 = table.clone(Kind)
setmetatable(_object_4, nil)
local _exp_3 = _object_4.Second
local _object_5 = table.clone(Counter)
setmetatable(_object_5, nil)
local _exp_4 = _object_5.start
local _object_6 = table.clone(Names)
setmetatable(_object_6, nil)
local _exp_5 = _object_6.first
local _object_7 = table.clone(Names)
setmetatable(_object_7, nil)
print(_exp_3, _exp_4, _exp_5, _object_7.second())
local _object_8 = {
	zero = 0,
}
for _k, _v in Kind do
	_object_8[_k] = _v
end
for _k, _v in Names do
	_object_8[_k] = _v
end
local all = _object_8
print(all.zero, all.First, all.first)
return {
	joined = joined,
	maybe = maybe,
	keep = keep,
}
