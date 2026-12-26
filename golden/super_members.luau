-- Compiled with roblox-ts v3.0.0-dev-d850993
local Named
do
	Named = setmetatable({}, {
		__tostring = function()
			return "Named"
		end,
	})
	Named.__index = Named
	function Named.new(...)
		local self = setmetatable({}, Named)
		return self:constructor(...) or self
	end
	function Named:constructor(first, second)
		if second == nil then
			second = 2
		end
		self.first = first
		self.second = second
	end
	function Named:total()
		return self.first + self.second
	end
end
local Loud
do
	local super = Named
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
		self.own = super.total(self)
		self.third = function()
			return super.second
		end
	end
	function Loud:read()
		return { super.first, super.second, super.title }
	end
	function Loud:write()
		super.first = 3
		local _exp = super
		_exp.first += 1
	end
	function Loud:total()
		return super.total(self) * 2
	end
end
local loud = Loud.new(1)
print(loud.own, loud:total())
return nil
