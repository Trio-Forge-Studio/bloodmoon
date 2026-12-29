-- Compiled with roblox-ts v3.0.0-dev-d850993
local G
do
	G = setmetatable({}, {
		__tostring = function()
			return "G"
		end,
	})
	G.__index = G
	function G.new(...)
		local self = setmetatable({}, G)
		return self:constructor(...) or self
	end
	function G:constructor()
		self.x = 1
	end
end
return {
	G = G,
}
