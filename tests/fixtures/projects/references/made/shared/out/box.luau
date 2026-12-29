-- Compiled with roblox-ts v3.0.0-dev-d850993
local Box
do
	Box = setmetatable({}, {
		__tostring = function()
			return "Box"
		end,
	})
	Box.__index = Box
	function Box.new(...)
		local self = setmetatable({}, Box)
		return self:constructor(...) or self
	end
	function Box:constructor(value)
		self.value = value
	end
	function Box:open()
		return self.value
	end
end
return {
	default = Box,
}
