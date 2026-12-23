-- Compiled with roblox-ts v3.0.0
-- Fields, methods, statics and constructors.
local Point
do
	Point = setmetatable({}, {
		__tostring = function()
			return "Point"
		end,
	})
	Point.__index = Point
	function Point.new(...)
		local self = setmetatable({}, Point)
		return self:constructor(...) or self
	end
	function Point:constructor(x, y)
		if y == nil then
			y = 0
		end
		-- at the end
		self.x = x
		self.y = y
		self.tag = "point"
		-- inside
		Point.count += 1
		self.label = `{x}`
		-- at the end
	end
	function Point:add(other)
		return Point.new(self.x + other.x, self.y + other.y)
	end
	function Point:scale(by)
		self.x *= by
		self.y *= by
		return self
	end
	function Point:of(x)
		return self.new(x, x)
	end
	function Point:toString()
		return `({self.x}, {self.y})`
	end
	function Point:__tostring()
		return self:toString()
	end
	Point.origin = Point.new(0, 0)
	Point.count = 0
end
local p = Point.new(1, 2):add(Point.origin):scale(2)
print(p.x, p.y, p.tag, Point:of(3):scale(2):toString())
local _value = p.label
if _value ~= "" and _value then
	print(p.label)
end
local Shape
do
	Shape = {}
	function Shape:constructor()
		self.name = "shape"
		self.seen = {}
	end
	function Shape:describe()
		local _seen = self.seen
		local _arg0 = self:area()
		table.insert(_seen, _arg0)
		return self.name .. tostring(self:area())
	end
	Shape.kinds = { "circle" }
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
	function Circle:constructor(radius)
		print("before")
		super.constructor(self)
		self.radius = radius
		self.name = "circle"
		print("after", self.radius)
	end
	function Circle:area()
		return math.pi * self.radius ^ 2
	end
	function Circle:describe()
		return super.describe(self) .. "!"
	end
end
local Disc
do
	local super = Circle
	Disc = setmetatable({}, {
		__tostring = function()
			return "Disc"
		end,
		__index = super,
	})
	Disc.__index = Disc
	function Disc.new(...)
		local self = setmetatable({}, Disc)
		return self:constructor(...) or self
	end
	function Disc:constructor(...)
		super.constructor(self, ...)
		self.size = self:area()
	end
	do
		local _exp = Disc.kinds
		table.insert(_exp, "disc")
		local n = #Disc.kinds
		print(n)
	end
	Disc.last = Disc.kinds[1]
end
local shapes = { Circle.new(1), Disc.new(2) }
for _, s in shapes do
	print(s:describe())
end
print(Disc.new(1).size, Disc.last, Disc.kinds)
local Named
do
	local super = Circle
	Named = setmetatable({}, {
		__tostring = function()
			return "Named"
		end,
		__index = super,
	})
	Named.__index = Named
	function Named:constructor(...)
		super.constructor(self, ...)
		self.callback = function(x)
			return self:area() + x
		end
	end
	function Named.helper(x)
		return x + 1
	end
	Named["quoted name"] = function(self)
		return 1
	end
	Named["end"] = function(self)
		return self.callback(1)
	end
	function Named:computed(...)
		local rest = { ... }
		return #rest
	end
end
print(Named.helper(1))
-- Methods that call each other need no types.
local Loop
do
	Loop = setmetatable({}, {
		__tostring = function()
			return "Loop"
		end,
	})
	Loop.__index = Loop
	function Loop.new(...)
		local self = setmetatable({}, Loop)
		return self:constructor(...) or self
	end
	function Loop:constructor()
		self.n = 0
	end
	function Loop:start()
		self:stop()
	end
	function Loop:stop()
		if self.n > 0 then
			self:start()
		end
		return nil
	end
end
Loop.new():start()
return {
	Point = Point,
}
