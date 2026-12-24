-- Compiled with roblox-ts v3.0.0-dev-d850993
local Loose
do
	local _inverse = {}
	Loose = setmetatable({}, {
		__index = _inverse,
	})
	Loose.One = 0
	_inverse[0] = "One"
end
local Space = {}
do
	local _container = Space
	local Held
	do
		Held = setmetatable({}, {
			__tostring = function()
				return "Held"
			end,
		})
		Held.__index = Held
		function Held.new(...)
			local self = setmetatable({}, Held)
			return self:constructor(...) or self
		end
		function Held:constructor()
		end
	end
	_container.Held = Held
end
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
end
return {
	Loose = Loose,
	Space = Space,
	default = Whole,
}
