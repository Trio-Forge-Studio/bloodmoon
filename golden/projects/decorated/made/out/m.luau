-- Compiled with roblox-ts v3.0.0-dev-d850993
local M
do
	M = setmetatable({}, {
		__tostring = function()
			return "M"
		end,
	})
	M.__index = M
	function M.new(...)
		local self = setmetatable({}, M)
		return self:constructor(...) or self
	end
	function M:constructor()
		self.x = 1
	end
end
return {
	M = M,
}
