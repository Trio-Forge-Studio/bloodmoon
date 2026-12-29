-- Compiled with roblox-ts v3.0.0-dev-d850993
local O
do
	O = setmetatable({}, {
		__tostring = function()
			return "O"
		end,
	})
	O.__index = O
	function O.new(...)
		local self = setmetatable({}, O)
		return self:constructor(...) or self
	end
	function O:constructor()
		self.x = 1
	end
end
return {
	O = O,
}
