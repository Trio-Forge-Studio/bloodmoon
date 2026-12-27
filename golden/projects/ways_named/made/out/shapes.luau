-- Compiled with roblox-ts v3.0.0-dev-d850993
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
		self.a = 1
	end
end
local make = function()
	return Shape.new()
end
local size = function()
	return {
		w = 1,
	}
end
local Other
do
	Other = setmetatable({}, {
		__tostring = function()
			return "Other"
		end,
	})
	Other.__index = Other
	function Other.new(...)
		local self = setmetatable({}, Other)
		return self:constructor(...) or self
	end
	function Other:constructor()
		self.o = 1
	end
end
local other = function()
	return Other.new()
end
return {
	Shape = Shape,
	make = make,
	size = size,
	default = Other,
	other = other,
}
