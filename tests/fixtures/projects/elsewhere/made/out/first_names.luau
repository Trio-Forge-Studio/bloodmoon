-- Compiled with roblox-ts v3.0.0-dev-d850993
local A1
do
	A1 = setmetatable({}, {
		__tostring = function()
			return "A1"
		end,
	})
	A1.__index = A1
	function A1.new(...)
		local self = setmetatable({}, A1)
		return self:constructor(...) or self
	end
	function A1:constructor()
		self.a = 1
	end
end
local A2
do
	A2 = setmetatable({}, {
		__tostring = function()
			return "A2"
		end,
	})
	A2.__index = A2
	function A2.new(...)
		local self = setmetatable({}, A2)
		return self:constructor(...) or self
	end
	function A2:constructor()
		self.a = 2
	end
end
local A3
do
	A3 = setmetatable({}, {
		__tostring = function()
			return "A3"
		end,
	})
	A3.__index = A3
	function A3.new(...)
		local self = setmetatable({}, A3)
		return self:constructor(...) or self
	end
	function A3:constructor()
		self.a = 3
	end
end
local A5
do
	A5 = setmetatable({}, {
		__tostring = function()
			return "A5"
		end,
	})
	A5.__index = A5
	function A5.new(...)
		local self = setmetatable({}, A5)
		return self:constructor(...) or self
	end
	function A5:constructor()
		self.a = 5
	end
end
local A6
do
	A6 = setmetatable({}, {
		__tostring = function()
			return "A6"
		end,
	})
	A6.__index = A6
	function A6.new(...)
		local self = setmetatable({}, A6)
		return self:constructor(...) or self
	end
	function A6:constructor()
		self.a = 6
	end
end
local f7 = {}
do
	local _container = f7
	local Q
	do
		Q = setmetatable({}, {
			__tostring = function()
				return "Q"
			end,
		})
		Q.__index = Q
		function Q.new(...)
			local self = setmetatable({}, Q)
			return self:constructor(...) or self
		end
		function Q:constructor()
			self.q = 1
		end
	end
	_container.Q = Q
end
local function one()
	return 1
end
local all = {}
return {
	one = one,
	default = A1,
	A1 = A1,
	B1 = A1,
	B2 = A2,
	A2 = A2,
	C2 = A2,
	A3 = A3,
	B3 = A3,
	A5 = A5,
	B5 = A5,
	B6 = A6,
	A6 = A6,
	g7 = f7,
	f7 = f7,
	two = one,
	all = all,
}
