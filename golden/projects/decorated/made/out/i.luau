-- Compiled with roblox-ts v3.0.0-dev-d850993
local I
do
	I = setmetatable({}, {
		__tostring = function()
			return "I"
		end,
	})
	I.__index = I
	function I.new(...)
		local self = setmetatable({}, I)
		return self:constructor(...) or self
	end
	function I:constructor()
		self.x = 1
	end
end
return {
	I = I,
}
