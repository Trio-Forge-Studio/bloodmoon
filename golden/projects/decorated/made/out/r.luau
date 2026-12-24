-- Compiled with roblox-ts v3.0.0-dev-d850993
local R
do
	R = setmetatable({}, {
		__tostring = function()
			return "R"
		end,
	})
	R.__index = R
	function R.new(...)
		local self = setmetatable({}, R)
		return self:constructor(...) or self
	end
	function R:constructor()
		self.x = 1
	end
end
return {
	R = R,
}
