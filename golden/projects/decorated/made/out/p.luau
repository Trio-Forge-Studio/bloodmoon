-- Compiled with roblox-ts v3.0.0-dev-d850993
local P
do
	P = setmetatable({}, {
		__tostring = function()
			return "P"
		end,
	})
	P.__index = P
	function P.new(...)
		local self = setmetatable({}, P)
		return self:constructor(...) or self
	end
	function P:constructor()
		self.x = 1
	end
end
return {
	P = P,
}
