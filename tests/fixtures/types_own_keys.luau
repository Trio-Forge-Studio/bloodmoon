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
return nil
