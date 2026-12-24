-- Compiled with roblox-ts v3.0.0-dev-d850993
local F
do
	F = setmetatable({}, {
		__tostring = function()
			return "F"
		end,
	})
	F.__index = F
	function F.new(...)
		local self = setmetatable({}, F)
		return self:constructor(...) or self
	end
	function F:constructor()
		self.x = 1
	end
end
return {
	F = F,
}
