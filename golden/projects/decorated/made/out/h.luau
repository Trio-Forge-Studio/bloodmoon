-- Compiled with roblox-ts v3.0.0-dev-d850993
local H
do
	H = setmetatable({}, {
		__tostring = function()
			return "H"
		end,
	})
	H.__index = H
	function H.new(...)
		local self = setmetatable({}, H)
		return self:constructor(...) or self
	end
	function H:constructor()
		self.x = 1
	end
end
return {
	H = H,
}
