-- Compiled with roblox-ts v3.0.0-dev-d850993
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
		self.x = x
		self.y = y
	end
	function Point:sum()
		return self.x + self.y
	end
	function Point:origin()
		return Point.new(0, 0)
	end
end
local function Named(Base)
	local _class
	do
		local super = Base
		_class = setmetatable({}, {
			__tostring = function()
				return "Anonymous"
			end,
			__index = super,
		})
		_class.__index = _class
		function _class.new(...)
			local self = setmetatable({}, _class)
			return self:constructor(...) or self
		end
		function _class:constructor(...)
			local args = { ... }
			super.constructor(self, unpack(args))
			self.label = "none"
		end
		function _class:rename(label)
			self.label = label
			return self
		end
		_class.made = 0
	end
	return _class
end
local function Scaled(Base)
	local Scaled
	do
		local super = Base
		Scaled = setmetatable({}, {
			__tostring = function()
				return "Scaled"
			end,
			__index = super,
		})
		Scaled.__index = Scaled
		function Scaled.new(...)
			local self = setmetatable({}, Scaled)
			return self:constructor(...) or self
		end
		function Scaled:constructor(...)
			super.constructor(self, ...)
			self.scale = 2
		end
		function Scaled:sum()
			return super.sum(self) * self.scale
		end
	end
	return Scaled
end
local NamedPoint = Named(Point)
local first = NamedPoint.new(1, 2)
print(first:rename("a").label, first:sum(), NamedPoint.made, NamedPoint:origin():sum())
local Both
do
	local super = Named(Scaled(Point))
	Both = setmetatable({}, {
		__tostring = function()
			return "Both"
		end,
		__index = super,
	})
	Both.__index = Both
	function Both.new(...)
		local self = setmetatable({}, Both)
		return self:constructor(...) or self
	end
	function Both:constructor(by)
		super.constructor(self, by, by)
		self:rename(`by {by}`)
	end
	function Both:show()
		return `{self.label}: {self:sum()} {self.scale}`
	end
end
print(Both.new(3):show())
return nil
