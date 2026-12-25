-- Compiled with roblox-ts v3.0.0-dev-d850993
local Holder
do
	Holder = setmetatable({}, {
		__tostring = function()
			return "Holder"
		end,
	})
	Holder.__index = Holder
	function Holder.new(...)
		local self = setmetatable({}, Holder)
		return self:constructor(...) or self
	end
	function Holder:constructor()
		self.v = nil
	end
	function Holder:a()
		return function(x)
			return self.v
		end
	end
	function Holder:b(x)
		return self.v
	end
	function Holder:c(x)
		local _object = {
			x = x,
			z = self.v,
		}
		for _k, _v in Holder.new() do
			_object[_k] = _v
		end
		return _object
	end
	function Holder:d(x)
		return function(y)
			return { x, y, self.v }
		end
	end
	function Holder:e(x, y, z)
		if y == nil then
			y = x
		end
		if z == nil then
			z = self.v
		end
		return {
			x = x,
			y = y,
			z = z,
		}
	end
end
local function make(x)
	local _class
	do
		_class = setmetatable({}, {
			__tostring = function()
				return "Anonymous"
			end,
		})
		_class.__index = _class
		function _class.new(...)
			local self = setmetatable({}, _class)
			return self:constructor(...) or self
		end
		function _class:constructor()
			self.p = x
		end
		function _class:q(y)
			return {
				x = x,
				y = y,
			}
		end
	end
	return _class
end
return {
	make = make,
	Holder = Holder,
}
