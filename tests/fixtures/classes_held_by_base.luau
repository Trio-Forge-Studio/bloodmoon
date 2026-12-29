-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Classes whose base speaks of them, in a method, a field, a static or an argument. None of them extends itself.
local Holding
do
	Holding = setmetatable({}, {
		__tostring = function()
			return "Holding"
		end,
	})
	Holding.__index = Holding
	function Holding.new(...)
		local self = setmetatable({}, Holding)
		return self:constructor(...) or self
	end
	function Holding:constructor()
		self.made = {}
	end
	function Holding:me()
		return self
	end
end
local Hold = Holding
local Leaf
do
	local super = Hold
	Leaf = setmetatable({}, {
		__tostring = function()
			return "Leaf"
		end,
		__index = super,
	})
	Leaf.__index = Leaf
	function Leaf.new(...)
		local self = setmetatable({}, Leaf)
		return self:constructor(...) or self
	end
	function Leaf:constructor(...)
		super.constructor(self, ...)
		self.name = "leaf"
	end
	function Leaf:tell()
		table.insert(self.made, self)
		return self:me().made[1]:me().name
	end
end
print(Leaf.new():tell())
-- Two that hold one another, and an interface that extends the class it is held by.
local Left
do
	local super = Hold
	Left = setmetatable({}, {
		__tostring = function()
			return "Left"
		end,
		__index = super,
	})
	Left.__index = Left
	function Left.new(...)
		local self = setmetatable({}, Left)
		return self:constructor(...) or self
	end
	function Left:constructor(...)
		super.constructor(self, ...)
		self.side = "left"
	end
end
local Right
do
	local super = Hold
	Right = setmetatable({}, {
		__tostring = function()
			return "Right"
		end,
		__index = super,
	})
	Right.__index = Right
	function Right.new(...)
		local self = setmetatable({}, Right)
		return self:constructor(...) or self
	end
	function Right:constructor(...)
		super.constructor(self, ...)
		self.side = "right"
	end
end
local Thing
do
	local super = Hold
	Thing = setmetatable({}, {
		__tostring = function()
			return "Thing"
		end,
		__index = super,
	})
	Thing.__index = Thing
	function Thing.new(...)
		local self = setmetatable({}, Thing)
		return self:constructor(...) or self
	end
	function Thing:constructor(...)
		super.constructor(self, ...)
		self.extra = 2
	end
end
local left = Left.new()
table.insert(left.made, Right.new())
print(left.made[1].side, #left.made[1].made, Thing.new():me():me().extra)
-- In an intersection, and as a union or a mapped type of the class.
local Both = Holding
local Joined
do
	local super = Both
	Joined = setmetatable({}, {
		__tostring = function()
			return "Joined"
		end,
		__index = super,
	})
	Joined.__index = Joined
	function Joined.new(...)
		local self = setmetatable({}, Joined)
		return self:constructor(...) or self
	end
	function Joined:constructor(...)
		super.constructor(self, ...)
		self.at = 3
	end
end
local joined = Joined.new()
joined.also = joined
joined.more = joined
print(joined.more.at, type(joined.also) == "table" and joined.also.at)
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
	function Point:constructor()
		self.x = 1
		self.y = 2
	end
	function Point:sum()
		return self.x + self.y
	end
end
local Part = Point
local Placed
do
	local super = Part
	Placed = setmetatable({}, {
		__tostring = function()
			return "Placed"
		end,
		__index = super,
	})
	Placed.__index = Placed
	function Placed.new(...)
		local self = setmetatable({}, Placed)
		return self:constructor(...) or self
	end
	function Placed:constructor(...)
		super.constructor(self, ...)
		self.z = 3
	end
	function Placed:all()
		return self.x + self.y + self.z
	end
end
print(Placed.new():all())
-- What a mixin adds, and what a static makes.
local function linked(base)
	local _class
	do
		local super = base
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
			super.constructor(self, ...)
		end
		function _class:follow(other)
			self.following = other
			return other
		end
	end
	return _class
end
local Linked
do
	local super = linked(Point)
	Linked = setmetatable({}, {
		__tostring = function()
			return "Linked"
		end,
		__index = super,
	})
	Linked.__index = Linked
	function Linked.new(...)
		local self = setmetatable({}, Linked)
		return self:constructor(...) or self
	end
	function Linked:constructor(...)
		super.constructor(self, ...)
		self.id = "linked"
	end
end
local chain = Linked.new()
chain:follow(Linked.new()).id = "second"
local _exp = chain.id
local _result = chain.following
if _result ~= nil then
	_result = _result.id
end
print(_exp, _result, chain:sum())
local Made
local Maker
do
	Maker = setmetatable({}, {
		__tostring = function()
			return "Maker"
		end,
	})
	Maker.__index = Maker
	function Maker.new(...)
		local self = setmetatable({}, Maker)
		return self:constructor(...) or self
	end
	function Maker:constructor()
	end
	function Maker:make()
		return Made.new()
	end
end
do
	local super = Maker
	Made = setmetatable({}, {
		__tostring = function()
			return "Made"
		end,
		__index = super,
	})
	Made.__index = Made
	function Made.new(...)
		local self = setmetatable({}, Made)
		return self:constructor(...) or self
	end
	function Made:constructor(...)
		super.constructor(self, ...)
		self.size = 4
	end
	function Made:again()
		return Made:make().size
	end
end
print(Made.new():again())
return nil
