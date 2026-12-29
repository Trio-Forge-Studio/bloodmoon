-- Compiled with roblox-ts v3.0.0-dev-d850993
local D
do
	D = setmetatable({}, {
		__tostring = function()
			return "D"
		end,
	})
	D.__index = D
	function D.new(...)
		local self = setmetatable({}, D)
		return self:constructor(...) or self
	end
	function D:constructor()
		self.x = 1
	end
end
return {
	D = D,
}
