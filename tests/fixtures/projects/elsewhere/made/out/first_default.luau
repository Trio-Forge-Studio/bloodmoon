-- Compiled with roblox-ts v3.0.0-dev-d850993
local A
do
	A = setmetatable({}, {
		__tostring = function()
			return "A"
		end,
	})
	A.__index = A
	function A.new(...)
		local self = setmetatable({}, A)
		return self:constructor(...) or self
	end
	function A:constructor()
		self.a = 4
	end
end
local all = {}
return {
	B = A,
	default = A,
	all = all,
}
