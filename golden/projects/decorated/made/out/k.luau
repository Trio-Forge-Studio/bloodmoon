-- Compiled with roblox-ts v3.0.0-dev-d850993
local K
do
	K = setmetatable({}, {
		__tostring = function()
			return "K"
		end,
	})
	K.__index = K
	function K.new(...)
		local self = setmetatable({}, K)
		return self:constructor(...) or self
	end
	function K:constructor()
		self.x = 1
	end
end
return {
	K = K,
}
