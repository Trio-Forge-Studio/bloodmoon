-- Compiled with roblox-ts v3.0.0-dev-d850993
local Values
do
	Values = setmetatable({}, {
		__tostring = function()
			return "Values"
		end,
	})
	Values.__index = Values
	function Values.new(...)
		local self = setmetatable({}, Values)
		return self:constructor(...) or self
	end
	function Values:constructor()
		self.a = 1
		self.b = "x"
		self.c = function()
			return 1
		end
		self.d = 1
		self.e = {}
		self.f = {}
		self.g = function(x)
			return { x }
		end
		self.h = nil
		self.i = `a{1}`
		self.j = "q"
		self.k = {}
		self.l = function(x)
			if x == nil then
				x = {}
			end
			return x
		end
		self.m = `t`
		self.n = -1
		self.o = true
		self.p = {}
		self.q = 1
		self.r = 1
		self.s = "a"
		self.t = "a"
		self.u = {
			z = {},
		}
		self.v = `a{"b"}`
	end
	Values.w = {}
end
local Marked
do
	Marked = setmetatable({}, {
		__tostring = function()
			return "Marked"
		end,
	})
	Marked.__index = Marked
	function Marked.new(...)
		local self = setmetatable({}, Marked)
		return self:constructor(...) or self
	end
	function Marked:constructor()
		self.a = {}
		self.b = {}
		self.c = {}
		self.d = {}
		self.e = {}
		self.f = nil
		self.g = function()
			return 1
		end
		self.h = `a{1}`
		self.i = `a{1}`
		self.j = 1
		self.k = 1
		self.l = 1
		self.m = 1
		self.n = ({})
		self.o = true
		self.p = -1
		self.r = { 1 }
		self.s = {
			a = {},
		}
		self.t = {}
		self.u = {}
		self.v = 1
		self.w = "a'"
		self.x = {}
	end
end
local Params
do
	Params = setmetatable({}, {
		__tostring = function()
			return "Params"
		end,
	})
	Params.__index = Params
	function Params.new(...)
		local self = setmetatable({}, Params)
		return self:constructor(...) or self
	end
	function Params:constructor(a, b, c, d, e, f, g, h, i, j, k, l, m)
		if b == nil then
			b = 1
		end
		if c == nil then
			c = 2
		end
		if d == nil then
			d = {}
		end
		if e == nil then
			e = { 1 }
		end
		if f == nil then
			f = function(x)
				return x
			end
		end
		if h == nil then
			h = "a"
		end
		if i == nil then
			i = nil
		end
		self.a = a
		self.b = b
		self.c = c
		self.d = d
		self.e = e
		self.f = f
		self.g = g
		self.h = h
		self.i = i
		self.j = j
		self.k = k
		self.l = l
		self.m = m
	end
end
local Left
do
	Left = setmetatable({}, {
		__tostring = function()
			return "Left"
		end,
	})
	Left.__index = Left
	function Left.new(...)
		local self = setmetatable({}, Left)
		return self:constructor(...) or self
	end
	function Left:constructor()
		self.k = 1
		self.l = 1
		self.m = 1
		self.n = {}
		self.o = {}
	end
end
local Right
do
	Right = setmetatable({}, {
		__tostring = function()
			return "Right"
		end,
	})
	Right.__index = Right
	function Right.new(...)
		local self = setmetatable({}, Right)
		return self:constructor(...) or self
	end
	function Right:constructor()
		self.k = "x"
		self.m = "x"
		self.n = {}
		self.o = {}
	end
end
local function same(x)
	return nil
end
local function part(x)
	return nil
end
local function lists(x)
	return nil
end
local function whole(x)
	return nil
end
local function named(x)
	return nil
end
local function filled(x)
	return {
		a = function(y, z)
			if y == nil then
				y = x
			end
			return y
		end,
		b = function(y)
			if y == nil then
				y = x
			end
			return y
		end,
		c = function(y)
			if y == nil then
				y = x
			end
			return y
		end,
		d = function(y)
			if y == nil then
				y = 1
			end
			return y
		end,
		e = function(y)
			if y == nil then
				y = x
			end
			return y
		end,
		f = function(y)
			return y
		end,
		g = function(y)
			if y == nil then
				y = nil
			end
			return x
		end,
		h = function(y)
			if y == nil then
				y = {}
			end
			return y
		end,
		i = function(y, z)
			if y == nil then
				y = {}
			end
			if z == nil then
				z = function(w)
					return w
				end
			end
			return x
		end,
		j = function(y, ...)
			local z = { ... }
			return x
		end,
	}
end
return {
	same = same,
	part = part,
	lists = lists,
	whole = whole,
	named = named,
	filled = filled,
	Values = Values,
	Marked = Marked,
	Params = Params,
	Left = Left,
	Right = Right,
}
