-- Compiled with roblox-ts v3.0.0-dev-d850993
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
	function _class:constructor(m, n)
		if m == nil then
			m = {}
		end
		if n == nil then
			n = {}
		end
		self.m = m
		self.n = n
		self.a = -0x10
		self.b = 0x10
		self.c = -1
		self.d = "it's"
		self.e = function(x)
			return x
		end
		self.f = {}
		self.g = 1
		self.h = ({})
		self.i = function(...)
			local b = { ... }
			return b
		end
		self.j = function(x)
			if x == nil then
				x = {}
			end
			return x
		end
	end
end
local a = _class.new()
local function id(x)
	return x
end
local _class_1
do
	_class_1 = setmetatable({}, {
		__tostring = function()
			return "Anonymous"
		end,
	})
	_class_1.__index = _class_1
	function _class_1.new(...)
		local self = setmetatable({}, _class_1)
		return self:constructor(...) or self
	end
	function _class_1:constructor()
		self.a = 1
		self.b = 2
		self.c = {}
	end
end
local b = id(_class_1)
local c = b.new()
local _class_2
do
	_class_2 = setmetatable({}, {
		__tostring = function()
			return "Anonymous"
		end,
	})
	_class_2.__index = _class_2
	function _class_2.new(...)
		local self = setmetatable({}, _class_2)
		return self:constructor(...) or self
	end
	function _class_2:constructor(x, y, z, ...)
		if y == nil then
			y = {}
		end
		local rest = { ... }
		self.a = {}
		self.b = "x"
		self.c = {}
		self.d = 1
	end
end
local d = _class_2
local function e(t)
	local _class_3
	do
		_class_3 = setmetatable({}, {
			__tostring = function()
				return "Anonymous"
			end,
		})
		_class_3.__index = _class_3
		function _class_3.new(...)
			local self = setmetatable({}, _class_3)
			return self:constructor(...) or self
		end
		function _class_3:constructor(d, e, f)
			if d == nil then
				d = {}
			end
			if e == nil then
				e = 1
			end
			if f == nil then
				f = 2
			end
			self.d = d
			self.e = e
			self.f = f
			self.a = {}
			self.b = {}
			self.c = function(x)
				return x
			end
		end
	end
	return _class_3
end
local f = e(1)
local g = f.new()
local function h()
	local _class_3
	do
		_class_3 = setmetatable({}, {
			__tostring = function()
				return "Anonymous"
			end,
		})
		_class_3.__index = _class_3
		function _class_3.new(...)
			local self = setmetatable({}, _class_3)
			return self:constructor(...) or self
		end
		function _class_3:constructor(a, b)
			if a == nil then
				a = 1
			end
			if b == nil then
				b = 2
			end
			self.a = a
			self.b = b
		end
	end
	return _class_3.new()
end
local Generic
do
	Generic = setmetatable({}, {
		__tostring = function()
			return "Generic"
		end,
	})
	Generic.__index = Generic
	function Generic.new(...)
		local self = setmetatable({}, Generic)
		return self:constructor(...) or self
	end
	function Generic:constructor()
		self.a = {}
	end
	function Generic:b()
		local _object = table.clone(Generic.new())
		setmetatable(_object, nil)
		return _object
	end
	function Generic:c()
		local _object = table.clone(self:d())
		setmetatable(_object, nil)
		return _object
	end
	function Generic:d()
		return self
	end
end
local i = function(a, b, c, d, e, f, g)
	if a == nil then
		a = 1
	end
	if b == nil then
		b = 1
	end
	if c == nil then
		c = {}
	end
	if d == nil then
		d = ""
	end
	if e == nil then
		e = nil
	end
	if f == nil then
		f = {}
	end
	return 1
end
local j = {}
local _class_3
do
	_class_3 = setmetatable({}, {
		__tostring = function()
			return "Anonymous"
		end,
	})
	_class_3.__index = _class_3
	function _class_3.new(...)
		local self = setmetatable({}, _class_3)
		return self:constructor(...) or self
	end
	function _class_3:constructor(a, b, c, d, e, f, g)
		if a == nil then
			a = 1
		end
		if b == nil then
			b = 1
		end
		if c == nil then
			c = {}
		end
		if d == nil then
			d = ""
		end
		if e == nil then
			e = nil
		end
		if f == nil then
			f = {}
		end
	end
end
local k = _class_3
local l = function(a, b, ...)
	if a == nil then
		a = 1
	end
	local c = { ... }
	return 1
end
local function m(a, b, ...)
	if a == nil then
		a = 1
	end
	if b == nil then
		b = {}
	end
	local c = { ... }
end
local function n(a, ...)
	if a == nil then
		a = {}
	end
	local c = { ... }
end
local Base
do
	Base = setmetatable({}, {
		__tostring = function()
			return "Base"
		end,
	})
	Base.__index = Base
	function Base.new(...)
		local self = setmetatable({}, Base)
		return self:constructor(...) or self
	end
	function Base:constructor()
		self.a = {}
		self.c = {}
	end
	function Base:b()
		return self.a
	end
end
local function o(t)
	local _class_4
	do
		local super = Base
		local Named = setmetatable({}, {
			__tostring = function()
				return "Named"
			end,
			__index = super,
		})
		Named.__index = Named
		function Named.new(...)
			local self = setmetatable({}, Named)
			return self:constructor(...) or self
		end
		function Named:constructor(...)
			super.constructor(self, ...)
			self.e = {}
		end
		_class_4 = Named
	end
	return _class_4
end
local p = o(1)
local _class_4
do
	local super = Base
	_class_4 = setmetatable({}, {
		__tostring = function()
			return "Anonymous"
		end,
		__index = super,
	})
	_class_4.__index = _class_4
	function _class_4.new(...)
		local self = setmetatable({}, _class_4)
		return self:constructor(...) or self
	end
	function _class_4:constructor(...)
		super.constructor(self, ...)
		self.f = {}
	end
end
local r = _class_4
local q = { l, m, n }
return {
	e = e,
	h = h,
	m = m,
	n = n,
	o = o,
	a = a,
	b = b,
	c = c,
	d = d,
	f = f,
	g = g,
	Generic = Generic,
	i = i,
	j = j,
	k = k,
	l = l,
	Base = Base,
	p = p,
	r = r,
	q = q,
}
