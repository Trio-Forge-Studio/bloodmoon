-- Compiled with roblox-ts v3.0.0-dev-d850993
local Beta
do
	Beta = setmetatable({}, {
		__tostring = function()
			return "Beta"
		end,
	})
	Beta.__index = Beta
	function Beta.new(...)
		local self = setmetatable({}, Beta)
		return self:constructor(...) or self
	end
	function Beta:constructor()
		self.size = 1
	end
end
local Yard
do
	Yard = setmetatable({}, {
		__tostring = function()
			return "Yard"
		end,
	})
	Yard.__index = Yard
	function Yard.new(...)
		local self = setmetatable({}, Yard)
		return self:constructor(...) or self
	end
	function Yard:constructor()
		self.length = 2
	end
end
local able
do
	able = setmetatable({}, {
		__tostring = function()
			return "able"
		end,
	})
	able.__index = able
	function able.new(...)
		local self = setmetatable({}, able)
		return self:constructor(...) or self
	end
	function able:constructor()
		self.width = 3
	end
end
return {
	default = Beta,
	Yard = Yard,
	able = able,
}
