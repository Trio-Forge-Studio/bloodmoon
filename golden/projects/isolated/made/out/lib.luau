-- Compiled with roblox-ts v3.0.0-dev-d850993
local n = 1
local Big
do
	local _inverse = {}
	Big = setmetatable({}, {
		__index = _inverse,
	})
	Big.A = 1
	_inverse[1] = "A"
	Big.B = 1
	_inverse[1] = "B"
	Big.C = 2
	_inverse[2] = "C"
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
		self.c = 1
	end
end
local N = {}
do
	local _container = N
	local v = 1
	_container.v = v
end
return {
	n = n,
	Big = Big,
	C = C,
	N = N,
	Consts = Consts,
}
