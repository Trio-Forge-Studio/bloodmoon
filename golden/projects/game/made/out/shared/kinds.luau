-- Compiled with roblox-ts v3.0.0-dev-d850993
local Color
do
	local _inverse = {}
	Color = setmetatable({}, {
		__index = _inverse,
	})
	Color.Red = 0
	_inverse[0] = "Red"
	Color.Blue = 1
	_inverse[1] = "Blue"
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
	function Box:constructor(size)
		self.size = size
	end
end
return {
	Color = Color,
	Box = Box,
}
