-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Only an object of this very class fits where one is asked for, as it has a private member.
local Crate
do
	Crate = setmetatable({}, {
		__tostring = function()
			return "Crate"
		end,
	})
	Crate.__index = Crate
	function Crate.new(...)
		local self = setmetatable({}, Crate)
		return self:constructor(...) or self
	end
	function Crate:constructor(mood)
		self.mood = mood
		self.locked = true
	end
	function Crate:open()
		self.locked = false
		return self.mood
	end
end
return {
	Crate = Crate,
}
