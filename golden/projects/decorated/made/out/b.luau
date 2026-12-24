-- Compiled with roblox-ts v3.0.0-dev-d850993
local B
do
	B = setmetatable({}, {
		__tostring = function()
			return "B"
		end,
	})
	B.__index = B
	function B.new(...)
		local self = setmetatable({}, B)
		return self:constructor(...) or self
	end
	function B:constructor()
		self.x = 1
	end
end
return {
	B = B,
}
