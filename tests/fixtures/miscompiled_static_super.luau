-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A method called through `super` in the value of a static field has no `this`.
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
	function Shop:constructor()
	end
	function Shop:five()
		return 5
	end
	function Shop:read()
		return self.price
	end
	Shop.price = 2
end
local plain = { pcall(function()
	local Bazaar
	do
		local super = Shop
		Bazaar = setmetatable({}, {
			__tostring = function()
				return "Bazaar"
			end,
			__index = super,
		})
		Bazaar.__index = Bazaar
		function Bazaar.new(...)
			local self = setmetatable({}, Bazaar)
			return self:constructor(...) or self
		end
		function Bazaar:constructor(...)
			super.constructor(self, ...)
		end
		Bazaar.start = super.five(Bazaar)
	end
	return Bazaar.start
end) }
print("without this:", plain[1], plain[1] and plain[2])
local own = { pcall(function()
	local Bazaar
	do
		local super = Shop
		Bazaar = setmetatable({}, {
			__tostring = function()
				return "Bazaar"
			end,
			__index = super,
		})
		Bazaar.__index = Bazaar
		function Bazaar.new(...)
			local self = setmetatable({}, Bazaar)
			return self:constructor(...) or self
		end
		function Bazaar:constructor(...)
			super.constructor(self, ...)
		end
		Bazaar.price = 3
		Bazaar.start = super.read(Bazaar)
	end
	return Bazaar.start
end) }
print("with this:", own[1], own[1] and own[2])
return nil
