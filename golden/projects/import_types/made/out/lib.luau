-- Compiled with roblox-ts v3.0.0-dev-d850993
local value = 1
local function f()
	return 1
end
local N = {}
do
	local _container = N
	local x = 1
	_container.x = x
end
local E
do
	local _inverse = {}
	E = setmetatable({}, {
		__index = _inverse,
	})
	E.A = 0
	_inverse[0] = "A"
	E.B = 1
	_inverse[1] = "B"
end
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
		self.a = 1
	end
	C.s = "x"
end
local D
do
	D = setmetatable({}, {
		__tostring = function()
			return "D"
		end,
	})
	D.__index = D
	function D.new(...)
		local self = setmetatable({}, D)
		return self:constructor(...) or self
	end
	function D:constructor()
		self.d = 1
	end
end
local hidden = 1
return {
	f = f,
	value = value,
	N = N,
	E = E,
	C = C,
	default = D,
	hidden = hidden,
}
