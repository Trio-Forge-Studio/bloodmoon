-- Compiled with roblox-ts v3.0.0-dev-d850993
local E
do
	E = setmetatable({}, {
		__tostring = function()
			return "E"
		end,
	})
	E.__index = E
	function E.new(...)
		local self = setmetatable({}, E)
		return self:constructor(...) or self
	end
	function E:constructor()
		self.x = 1
	end
end
return {
	E = E,
}
