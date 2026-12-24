-- Compiled with roblox-ts v3.0.0-dev-d850993
local C
do
	C = setmetatable({}, {
		__tostring = function()
			return "C"
		end,
	})
	C.__index = C
	function C.new(...)
		local self = setmetatable({}, C)
		return self:constructor(...) or self
	end
	function C:constructor()
		self.x = 1
	end
end
return {
	C = C,
}
