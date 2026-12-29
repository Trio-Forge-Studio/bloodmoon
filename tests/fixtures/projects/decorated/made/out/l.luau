-- Compiled with roblox-ts v3.0.0-dev-d850993
local L
do
	L = setmetatable({}, {
		__tostring = function()
			return "L"
		end,
	})
	L.__index = L
	function L.new(...)
		local self = setmetatable({}, L)
		return self:constructor(...) or self
	end
	function L:constructor()
		self.x = 1
	end
end
return {
	L = L,
}
