-- Compiled with roblox-ts v3.0.0-dev-d850993
local Def
do
	Def = setmetatable({}, {
		__tostring = function()
			return "Def"
		end,
	})
	Def.__index = Def
	function Def.new(...)
		local self = setmetatable({}, Def)
		return self:constructor(...) or self
	end
	function Def:constructor()
		self.size = Vector3.zero
	end
end
local function make()
	return Def.new()
end
return {
	make = make,
	default = Def,
}
