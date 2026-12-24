-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Fields without a type that the constructor gives one by taking a value apart.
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
		self.motor, self.binding, self.set = use(1)
	end
	function A:go()
		self.set(self.motor)
		return #self.binding
	end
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
	function C:constructor(pair)
		local _binding = pair
		self.a = _binding[1]
		self.b = _binding[2]
	end
	function C:go()
		return self.a + #self.b
	end
end
return {
	A = A,
	C = C,
}
