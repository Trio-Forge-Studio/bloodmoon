-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A method that a class and an interface of its name declare takes the calls of both.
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
		self.total = 0
	end
	function Counter:add(by)
		if by == nil then
			by = 1
		end
		self.total += by
		return self.total
	end
end
local Events
do
	Events = setmetatable({}, {
		__tostring = function()
			return "Events"
		end,
	})
	Events.__index = Events
	function Events.new(...)
		local self = setmetatable({}, Events)
		return self:constructor(...) or self
	end
	function Events:constructor()
	end
	function Events:on(name, go)
		print(name)
		go(if name == "level" then 2 else "two")
	end
end
local counter = Counter.new()
print(counter:add(), counter:add(2, 3))
local events = Events.new()
events:on("level", function(level)
	return print(level + 1)
end)
events:on("said", function(text)
	return print(#text)
end)
events:on("none", function() end)
local Loud
do
	local super = Events
	Loud = setmetatable({}, {
		__tostring = function()
			return "Loud"
		end,
		__index = super,
	})
	Loud.__index = Loud
	function Loud.new(...)
		local self = setmetatable({}, Loud)
		return self:constructor(...) or self
	end
	function Loud:constructor(...)
		super.constructor(self, ...)
	end
	function Loud:on(name, go)
		super.on(self, name, go)
		super.on(self, "level", function(level)
			return print(level * 2)
		end)
	end
end
Loud.new():on("other", function(x)
	return print(x)
end)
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
	function Box:constructor(held)
		self.held = held
	end
	function Box:get(...)
		local rest = { ... }
		print(#rest)
		return self.held
	end
end
local box = Box.new("a")
print(#box:get(1), #box:get("b", "c"))
local Bus
do
	Bus = setmetatable({}, {
		__tostring = function()
			return "Bus"
		end,
	})
	Bus.__index = Bus
	function Bus.new(...)
		local self = setmetatable({}, Bus)
		return self:constructor(...) or self
	end
	function Bus:constructor()
		self.heard = 0
	end
	function Bus:fire(name, ...)
		local given = { ... }
		self.heard += #given
		print(name, self.heard)
	end
end
local bus = Bus.new()
bus:fire("level", 1)
bus:fire("said", "a")
local Shape
do
	Shape = setmetatable({}, {
		__tostring = function()
			return "Shape"
		end,
	})
	Shape.__index = Shape
	function Shape.new(...)
		local self = setmetatable({}, Shape)
		return self:constructor(...) or self
	end
	function Shape:constructor()
	end
	function Shape:grow(by)
		return if type(by) == "number" then by else #by
	end
end
local shape = Shape.new()
print(shape:grow(2) + shape:grow("abc"))
return nil
