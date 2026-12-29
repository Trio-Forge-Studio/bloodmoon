-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Classes Flamework has nothing to do with, besides naming them.
-- @metadata macro
print(id("classes_plain@Later"))
local Shop
do
	Shop = setmetatable({}, {
		__tostring = function()
			return "Shop"
		end,
	})
	Shop.__index = Shop
	function Shop.new(...)
		local self = setmetatable({}, Shop)
		return self:constructor(...) or self
	end
	function Shop:constructor(name)
		self.name = name
		self.price = 3
		self.owner = id("classes_plain@Shop")
		print(id("classes_plain@Later"))
	end
	function Shop:sell(amount, line)
		print(amount, line)
	end
	function Shop:open()
		self:sell(self.price, 33)
		print(id("classes_plain@Shop"))
	end
	Shop.kind = id("classes_plain@Shop")
end
local function build()
	local Inner
	do
		Inner = setmetatable({}, {
			__tostring = function()
				return "Inner"
			end,
		})
		Inner.__index = Inner
		function Inner.new(...)
			local self = setmetatable({}, Inner)
			return self:constructor(...) or self
		end
		function Inner:constructor()
			self.size = 1
		end
	end
	return Inner.new().size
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
	function Box:constructor(value)
		self.value = value
	end
end
local shop = Shop.new("a")
shop:sell(build(), 50)
print(id("classes_plain@Box"), id("classes_plain@Shop"), shop.name)
return nil
