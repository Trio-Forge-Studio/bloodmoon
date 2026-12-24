-- Compiled with roblox-ts v3.0.0-dev-d850993
local Round
do
	Round = setmetatable({}, {
		__tostring = function()
			return "Round"
		end,
	})
	Round.__index = Round
	function Round.new(...)
		local self = setmetatable({}, Round)
		return self:constructor(...) or self
	end
	function Round:constructor()
	end
end
local Kind
do
	local _inverse = {}
	Kind = setmetatable({}, {
		__index = _inverse,
	})
	Kind.Flat = 0
	_inverse[0] = "Flat"
	Kind.Deep = 1
	_inverse[1] = "Deep"
end
local Late
do
	Late = setmetatable({}, {
		__tostring = function()
			return "Late"
		end,
	})
	Late.__index = Late
	function Late.new(...)
		local self = setmetatable({}, Late)
		return self:constructor(...) or self
	end
	function Late:constructor()
		self.late = true
	end
end
local Main
do
	Main = setmetatable({}, {
		__tostring = function()
			return "Main"
		end,
	})
	Main.__index = Main
	function Main.new(...)
		local self = setmetatable({}, Main)
		return self:constructor(...) or self
	end
	function Main:constructor()
		self.main = 1
	end
end
return {
	Round = Round,
	Kind = Kind,
	Later = Late,
	default = Main,
}
