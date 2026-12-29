-- Compiled with roblox-ts v3.0.0-dev-d850993
local N
do
	N = setmetatable({}, {
		__tostring = function()
			return "N"
		end,
	})
	N.__index = N
	function N.new(...)
		local self = setmetatable({}, N)
		return self:constructor(...) or self
	end
	function N:constructor()
		self.x = 1
	end
end
return {
	N = N,
}
