-- Compiled with roblox-ts v3.0.0-dev-d850993
local Kept
do
	Kept = setmetatable({}, {
		__tostring = function()
			return "Kept"
		end,
	})
	Kept.__index = Kept
	function Kept.new(...)
		local self = setmetatable({}, Kept)
		return self:constructor(...) or self
	end
	function Kept:constructor()
		self.name = "x"
	end
	function Kept.make()
		return Kept.new()
	end
	Kept.size = 1
	Kept.own = function()
		return 2
	end
end
return Kept
