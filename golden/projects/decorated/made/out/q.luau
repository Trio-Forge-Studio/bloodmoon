-- Compiled with roblox-ts v3.0.0-dev-d850993
local Q
do
	Q = setmetatable({}, {
		__tostring = function()
			return "Q"
		end,
	})
	Q.__index = Q
	function Q.new(...)
		local self = setmetatable({}, Q)
		return self:constructor(...) or self
	end
	function Q:constructor()
		self.x = 1
	end
end
return {
	Q = Q,
}
