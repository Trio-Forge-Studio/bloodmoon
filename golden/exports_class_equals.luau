-- Compiled with roblox-ts v3.0.0
local Whole
do
	Whole = setmetatable({}, {
		__tostring = function()
			return "Whole"
		end,
	})
	Whole.__index = Whole
	function Whole.new(...)
		local self = setmetatable({}, Whole)
		return self:constructor(...) or self
	end
	function Whole:constructor()
	end
	Whole.count = 0
end
return Whole
