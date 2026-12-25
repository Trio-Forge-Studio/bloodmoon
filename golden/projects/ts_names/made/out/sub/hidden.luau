-- Compiled with roblox-ts v3.0.0-dev-d850993
local Hidden
do
	Hidden = setmetatable({}, {
		__tostring = function()
			return "Hidden"
		end,
	})
	Hidden.__index = Hidden
	function Hidden.new(...)
		local self = setmetatable({}, Hidden)
		return self:constructor(...) or self
	end
	function Hidden:constructor()
		self.h = 1
	end
end
local hidden = Hidden.new()
return {
	Shown = Hidden,
	hidden = hidden,
}
