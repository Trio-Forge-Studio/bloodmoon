-- Compiled with roblox-ts v3.0.0-dev-d850993
local Shapes
local Shapes = {}
do
	local _container = Shapes
	-- Leads the first statement.
	local x = 1
	local y = 2
	_container.x = x
	_container.y = y
	_container.z = 3
	_container.z += 1
	local hidden = x + _container.z
	local function area(n)
		return n + _container.z + hidden + Shapes.x
	end
	_container.area = area
	local Side
	do
		local _inverse = {}
		Side = setmetatable({}, {
			__index = _inverse,
		})
		Side.Left = 0
		_inverse[0] = "Left"
		Side.Right = 1
		_inverse[1] = "Right"
	end
	_container.Side = Side
	local _binding = {
		q = 1,
		r = 2,
	}
	local q = _binding.q
	local rr = _binding.r
	_container.q = q
	_container.rr = rr
	local m, n = 1, 2
	_container.m = m
	_container.n = n
	local Inner = {}
	do
		local _container_1 = Inner
		local deep = x
		_container_1.deep = deep
		_container_1.mut = 1
		_container_1.mut = _container.z
	end
	_container.Inner = Inner
	local function over(a)
		return `<{a}>`
	end
	_container.over = over
	local later
	local early = function()
		return later()
	end
	function later()
		return 1
	end
	print(early())
	-- Trails the last one.
end
local First
local First = {}
do
	local _container = First
	local Second = {}
	do
		local _container_1 = Second
		local Third = {}
		do
			local _container_2 = Third
			_container_2.v = 1
			local function up()
				_container_2.v += 1
				return First.Second.Third.v
			end
			_container_2.up = up
		end
		_container_1.Third = Third
	end
	_container.Second = Second
end
local NoExports = {}
do
	print("runs")
end
local OnlyTypes = {}
do
	local _container = OnlyTypes
	print("runs too")
end
local point = {
	a = 1,
}
local maybe = point
print(Shapes.x, Shapes.z, Shapes.area(1), Shapes.Inner.deep, Shapes.Inner.mut)
print(Shapes.Side.Left, Shapes.Side[1], 5, First.Second.Third.up(), Shapes.q, Shapes.rr, Shapes.n)
Shapes.z = 5
Shapes.z += 1
local _exp = Shapes.Inner
local _readable = _exp.mut
local _original = Shapes.z
Shapes.z -= 1
_exp.mut = _readable + _original
local _original_1 = Shapes.z
Shapes.z += 1
local kept = _original_1 + Shapes.Inner.mut
local _binding = Shapes.Inner.mut
local _binding_1 = Shapes.z
Shapes.z = _binding
Shapes.Inner.mut = _binding_1
local _exp_1 = Shapes.z
local _exp_2 = Shapes.Inner.mut
local _result = maybe
if _result ~= nil then
	_result = _result.a
end
print(kept, _exp_1, _exp_2, _result, Shapes.over("x"))
Shapes.area = function()
	return 7
end
point = {
	a = Shapes.area(0),
}
print(point.a)
-- Used before it is declared.
local Late
local function useLate()
	return Late.k + Late.me()
end
Late = {}
do
	local _container = Late
	local k = 1
	_container.k = k
	local me = function()
		return Late.k
	end
	_container.me = me
end
print(useLate())
local Loop = {}
do
	local _container = Loop
	_container.i = 0
	do
		_container.i = 1
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				_container.i += 1
			else
				_shouldIncrement = true
			end
			if not (_container.i < 3) then
				break
			end
			print(_container.i)
		end
	end
	while _container.i > 0 do
		_container.i -= 1
	end
	local _binding_2 = {
		a = 1,
		b = 2,
	}
	_container.a = _binding_2.a
	_container.b = _binding_2.b
	_container.a, _container.b = _container.b, _container.a
	local read = function()
		return _container.a - _container.b
	end
	print(_container.i, read())
end
print(Loop.a, Loop.b)
-- The inner one hides the outer.
local Shadow = {}
do
	local _container = Shadow
	local one = 1
	_container.one = one
	local Shadow = {}
	do
		local _container_1 = Shadow
		local two = one + 1
		_container_1.two = two
	end
	_container.Shadow = Shadow
	print(Shadow.two)
end
print(Shadow.Shadow.two)
local Itself
local Itself = {}
do
	local _container = Itself
	local a = 1
	_container.a = a
	print(Itself.a)
end
local Before = {}
do
	local _container = Before
	local late, after
	local function early()
		return late + after()
	end
	late = 1
	function after()
		return 1
	end
	_container.after = after
	print(early())
	local both = 1
	local other = both
	_container.both = both
	_container.other = other
end
local other = Before.other
print(other, Before.both)
local Classes
local Classes = {}
do
	local _container = Classes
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
			self.count = 1
			Counter.made += 1
		end
		function Counter:add()
			self.count += Classes.Counter.made
			return self.count
		end
		Counter.made = 0
	end
	_container.Counter = Counter
end
local More
do
	local super = Classes.Counter
	More = setmetatable({}, {
		__tostring = function()
			return "More"
		end,
		__index = super,
	})
	More.__index = More
	function More.new(...)
		local self = setmetatable({}, More)
		return self:constructor(...) or self
	end
	function More:constructor(...)
		super.constructor(self, ...)
	end
	function More:twice()
		return self:add() * 2
	end
end
print(Classes.Counter.new():add(), More.new():twice())
local Given = {}
do
	local _container = Given
	local value = Shapes.x
	_container.value = value
end
return {
	Given = Given,
}
