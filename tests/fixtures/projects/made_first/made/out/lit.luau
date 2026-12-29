-- Compiled with roblox-ts v3.0.0-dev-d850993
local function lit(x)
	return {
		made = x,
	}
end
local function nested(x)
	local _object = table.clone({
		a = 1,
	})
	setmetatable(_object, nil)
	_object.made = {
		deep = x,
	}
	return _object
end
local function twice(x)
	return lit(lit(x))
end
local function both(x, y)
	return {
		x = x,
		y = y,
	}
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
	function Box:constructor(x)
		self.x = x
	end
	function Box:shown()
		return {
			made = self.x,
		}
	end
end
return {
	lit = lit,
	nested = nested,
	twice = twice,
	both = both,
	Box = Box,
}
