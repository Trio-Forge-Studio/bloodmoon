-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Lists of many classes, functions and objects, where the type is known.
local Shape
do
	Shape = {}
	function Shape:constructor(size)
		self.size = size
	end
	function Shape:round(n)
		return math.floor(n * 10) / 10
	end
end
local Square
do
	local super = Shape
	Square = setmetatable({}, {
		__tostring = function()
			return "Square"
		end,
		__index = super,
	})
	Square.__index = Square
	function Square.new(...)
		local self = setmetatable({}, Square)
		return self:constructor(...) or self
	end
	function Square:constructor(...)
		super.constructor(self, ...)
	end
	function Square:area()
		return self.size ^ 2
	end
end
local Circle
do
	local super = Shape
	Circle = setmetatable({}, {
		__tostring = function()
			return "Circle"
		end,
		__index = super,
	})
	Circle.__index = Circle
	function Circle.new(...)
		local self = setmetatable({}, Circle)
		return self:constructor(...) or self
	end
	function Circle:constructor(...)
		super.constructor(self, ...)
	end
	function Circle:round(n)
		return n
	end
	function Circle:area()
		return self:round(3 * self.size ^ 2)
	end
end
local Line
do
	local super = Shape
	Line = setmetatable({}, {
		__tostring = function()
			return "Line"
		end,
		__index = super,
	})
	Line.__index = Line
	function Line.new(...)
		local self = setmetatable({}, Line)
		return self:constructor(...) or self
	end
	function Line:constructor(...)
		super.constructor(self, ...)
		self.wide = 1
	end
	function Line:area()
		return self.wide * 0
	end
end
local Half
do
	local super = Square
	Half = setmetatable({}, {
		__tostring = function()
			return "Half"
		end,
		__index = super,
	})
	Half.__index = Half
	function Half.new(...)
		local self = setmetatable({}, Half)
		return self:constructor(...) or self
	end
	function Half:constructor(...)
		super.constructor(self, ...)
		self.half = true
	end
	function Half:area()
		return super.area(self) / 2
	end
end
local Ring
do
	local super = Circle
	Ring = setmetatable({}, {
		__tostring = function()
			return "Ring"
		end,
		__index = super,
	})
	Ring.__index = Ring
	function Ring.new(...)
		local self = setmetatable({}, Ring)
		return self:constructor(...) or self
	end
	function Ring:constructor(...)
		super.constructor(self, ...)
		self.inner = 1
	end
	function Ring:area()
		return super.area(self) - 3 * self.inner
	end
end
local Dot
do
	local super = Shape
	Dot = setmetatable({}, {
		__tostring = function()
			return "Dot"
		end,
		__index = super,
	})
	Dot.__index = Dot
	function Dot.new(...)
		local self = setmetatable({}, Dot)
		return self:constructor(...) or self
	end
	function Dot:constructor(...)
		super.constructor(self, ...)
		self.dots = 1
	end
	function Dot:area()
		return self.dots
	end
end
local makers = {
	square = function(size)
		return Square.new(size)
	end,
	circle = function(size)
		return Circle.new(size)
	end,
	line = function(size)
		return Line.new(size)
	end,
	half = function(size)
		return Half.new(size)
	end,
	ring = function(size)
		return Ring.new(size)
	end,
	dot = function(size)
		return Dot.new(size)
	end,
}
local shapes = { Square.new(1), Circle.new(2), Line.new(3), Half.new(4), Ring.new(5), Dot.new(6) }
local seen = {
	[Square.new(1)] = true,
	[Circle.new(2)] = true,
	[Line.new(3)] = true,
	[Half.new(4)] = true,
	[Ring.new(5)] = true,
	[Dot.new(6)] = true,
}
local function all()
	return { Square.new(7), Circle.new(8), Line.new(9), Half.new(10), Ring.new(11), Dot.new(12) }
end
local Box
do
	Box = setmetatable({}, {
		__tostring = function()
			return "Box"
		end,
	})
	Box.__index = Box
	function Box.new(...)
		local self = setmetatable({}, Box)
		return self:constructor(...) or self
	end
	function Box:constructor()
		self.held = { Dot.new(1), Ring.new(2), Half.new(3), Line.new(4), Circle.new(5), Square.new(6) }
	end
end
local function sum(list, more)
	if more == nil then
		more = 0
	end
	local total = more
	for _, one in list do
		total += one:area()
	end
	return total
end
local function run()
	local out = {}
	for _, name in { "square", "circle", "line", "half", "ring", "dot" } do
		table.insert(out, makers[name](2):area())
	end
	local _arg0 = sum(shapes)
	-- ▼ ReadonlySet.size ▼
	local _size = 0
	for _ in seen do
		_size += 1
	end
	-- ▲ ReadonlySet.size ▲
	local _arg2 = sum(all())
	local _arg3 = sum(Box.new().held)
	-- ▼ Array.push ▼
	table.insert(out, _arg0)
	table.insert(out, _size)
	table.insert(out, _arg2)
	table.insert(out, _arg3)
	-- ▲ Array.push ▲
	table.insert(out, sum({ Square.new(1), Circle.new(2), Line.new(3), Half.new(4), Ring.new(5), Dot.new(6) }, 100))
	local _binding = all()
	local first = _binding[1]
	local rest = table.move(_binding, 2, #_binding, 1, {})
	local _arg0_1 = first:area()
	local _arg1 = #rest
	-- ▼ Array.push ▼
	table.insert(out, _arg0_1)
	table.insert(out, _arg1)
	-- ▲ Array.push ▲
	return out
end
return {
	run = run,
}
