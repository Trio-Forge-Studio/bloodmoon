-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A class whose base asks for the keys of the class itself.
local Model
do
	Model = setmetatable({}, {
		__tostring = function()
			return "Model"
		end,
	})
	Model.__index = Model
	function Model.new(...)
		local self = setmetatable({}, Model)
		return self:constructor(...) or self
	end
	function Model:constructor()
		self.createdAt = 1
	end
end
local Keyed
do
	local super = Model
	Keyed = setmetatable({}, {
		__tostring = function()
			return "Keyed"
		end,
		__index = super,
	})
	Keyed.__index = Keyed
	function Keyed.new(...)
		local self = setmetatable({}, Keyed)
		return self:constructor(...) or self
	end
	function Keyed:constructor(...)
		super.constructor(self, ...)
	end
end
local Person
do
	local super = Keyed
	Person = setmetatable({}, {
		__tostring = function()
			return "Person"
		end,
		__index = super,
	})
	Person.__index = Person
	function Person.new(...)
		local self = setmetatable({}, Person)
		return self:constructor(...) or self
	end
	function Person:constructor(...)
		super.constructor(self, ...)
		self.age = 2
		self.name = "x"
	end
end
local person = Person.new()
person.held = "age"
print(person.createdAt, person.held, person.age)
local Partly
do
	local super = Model
	Partly = setmetatable({}, {
		__tostring = function()
			return "Partly"
		end,
		__index = super,
	})
	Partly.__index = Partly
	function Partly.new(...)
		local self = setmetatable({}, Partly)
		return self:constructor(...) or self
	end
	function Partly:constructor(...)
		super.constructor(self, ...)
	end
end
local Item
do
	local super = Partly
	Item = setmetatable({}, {
		__tostring = function()
			return "Item"
		end,
		__index = super,
	})
	Item.__index = Item
	function Item.new(...)
		local self = setmetatable({}, Item)
		return self:constructor(...) or self
	end
	function Item:constructor(...)
		super.constructor(self, ...)
		self.price = 3
	end
	function Item:copy()
		local key = "createdAt"
		return self[key]
	end
end
local item = Item.new()
item.held = {
	price = 4,
}
print(item.held.price, (item:copy()))
local Values
do
	local super = Model
	Values = setmetatable({}, {
		__tostring = function()
			return "Values"
		end,
		__index = super,
	})
	Values.__index = Values
	function Values.new(...)
		local self = setmetatable({}, Values)
		return self:constructor(...) or self
	end
	function Values:constructor(...)
		super.constructor(self, ...)
	end
end
local Pair
do
	local super = Values
	Pair = setmetatable({}, {
		__tostring = function()
			return "Pair"
		end,
		__index = super,
	})
	Pair.__index = Pair
	function Pair.new(...)
		local self = setmetatable({}, Pair)
		return self:constructor(...) or self
	end
	function Pair:constructor(...)
		super.constructor(self, ...)
		self.left = 5
		self.right = "r"
	end
end
local pair = Pair.new()
pair.held = 6
print(pair.held, pair.left)
local rows = { "cell" }
print(rows[1], #rows)
return nil
