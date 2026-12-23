-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Fields that only the constructor gives a type.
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
	function Point:constructor(x, y, name)
		self.x = x
		self.y = y
		self.seen = 0
		if name == nil then
			self.label = "point"
		else
			self.label = `{name}!`
		end
	end
	function Point:sum()
		self.seen += 1
		self.seen += 1
		return self.x + self.y
	end
	function Point:describe()
		return self.label .. tostring(self.seen)
	end
end
local Holder
do
	Holder = setmetatable({}, {
		__tostring = function()
			return "Holder"
		end,
	})
	Holder.__index = Holder
	function Holder.new(...)
		local self = setmetatable({}, Holder)
		return self:constructor(...) or self
	end
	function Holder:constructor(...)
		local items = { ... }
		self.items = items
		if #items > 0 then
			self.first = items[1]
		end
	end
	function Holder:count()
		return #self.items
	end
end
local Either
do
	Either = setmetatable({}, {
		__tostring = function()
			return "Either"
		end,
	})
	Either.__index = Either
	function Either.new(...)
		local self = setmetatable({}, Either)
		return self:constructor(...) or self
	end
	function Either:constructor(flag)
		if flag then
			self.value = 1
			return nil
		end
		self.value = "one"
	end
	function Either:show()
		return if type(self.value) == "number" then self.value + 1 else #self.value
	end
end
local Wide
do
	local super = Point
	Wide = setmetatable({}, {
		__tostring = function()
			return "Wide"
		end,
		__index = super,
	})
	Wide.__index = Wide
	function Wide.new(...)
		local self = setmetatable({}, Wide)
		return self:constructor(...) or self
	end
	function Wide:constructor(size)
		super.constructor(self, size, size)
		self.area = self.x * self.y
	end
end
local p = Point.new(1, 2)
print(p:sum(), p:describe(), Point.new(3, 4, "b"):describe())
local h = Holder.new("a", "b")
print(h:count(), h.first, Holder.new().first)
print(Either.new(true):show(), Either.new(false):show())
print(Wide.new(3).area + 1)
-- Static blocks type static fields, and what is added to an empty array types it.
local Registry
do
	Registry = setmetatable({}, {
		__tostring = function()
			return "Registry"
		end,
	})
	Registry.__index = Registry
	function Registry.new(...)
		local self = setmetatable({}, Registry)
		return self:constructor(...) or self
	end
	function Registry:constructor()
		self.names = {}
		for _, n in { "a", "b" } do
			table.insert(self.names, n)
		end
		print(#self.names)
	end
	function Registry:all()
		return table.concat(self.names, "+")
	end
	do
		Registry.count = 2
	end
end
print(Registry.count + 1, Registry.new():all())
return nil
