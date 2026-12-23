-- Compiled with roblox-ts v3.0.0-dev-d850993
local default
do
	default = setmetatable({}, {
		__tostring = function()
			return "default"
		end,
	})
	default.__index = default
	function default.new(...)
		local self = setmetatable({}, default)
		return self:constructor(...) or self
	end
	function default:constructor()
		self.x = 1
	end
	function default:get2()
		return self.x + 1
	end
end
return {
	default = default,
}
