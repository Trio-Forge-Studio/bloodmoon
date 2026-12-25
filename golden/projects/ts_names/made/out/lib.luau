-- Compiled with roblox-ts v3.0.0-dev-d850993
local n = 1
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
		self.c = 1
	end
end
local function make()
	return C.new()
end
return {
	default = make,
	n = n,
	C = C,
}
