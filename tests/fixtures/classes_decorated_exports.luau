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
	end
	function A:m()
		return 1
	end
	local _descriptor = note(A, "m", {
		value = A.m,
	})
	if _descriptor then
		A.m = _descriptor.value
	end
	A = note(A) or A
end
local B
do
	B = {}
	function B:constructor()
		self.x = 1
	end
	note(B, "x")
	B = note(B) or B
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
	end
	C = note(C) or C
end
return {
	default = A,
	B = B,
	C = C,
}
