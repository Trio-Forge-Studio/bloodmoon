-- Compiled with roblox-ts v3.0.0-dev-d850993
local J
do
	J = setmetatable({}, {
		__tostring = function()
			return "J"
		end,
	})
	J.__index = J
	function J.new(...)
		local self = setmetatable({}, J)
		return self:constructor(...) or self
	end
	function J:constructor()
		self.x = 1
	end
end
return {
	J = J,
}
