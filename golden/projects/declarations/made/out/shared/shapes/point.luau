-- Compiled with roblox-ts v3.0.0-dev-d850993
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
	function Point:constructor(x, y)
		self.x = x
		self.y = y
	end
	function Point:with(_param)
		local x = _param.x
		if x == nil then
			x = self.x
		end
		local y = _param.y
		if y == nil then
			y = self.y
		end
		return Point.new(x, y)
	end
	function Point:length()
		return math.sqrt(self.x ^ 2 + self.y ^ 2)
	end
	Point.zero = Point.new(0, 0)
end
return {
	Point = Point,
}
