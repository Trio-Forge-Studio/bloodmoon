-- Compiled with roblox-ts v3.0.0-dev-d850993
local K
do
	K = setmetatable({}, {
		__tostring = function()
			return "K"
		end,
	})
	K.__index = K
	function K.new(...)
		local self = setmetatable({}, K)
		return self:constructor(...) or self
	end
	function K:constructor()
		self.a = 1
	end
	K.s = 2
end
local i = {
	b = K.s,
}
print(K.new().a, i.b, 7)
local kf = 7
print(kf)
print(D.v, D.new().x, D.f(), D.In.new().z)
print(od.q.x, D.y)
D.w = 3
print(D.w)
local Sub
do
	local super = D
	Sub = setmetatable({}, {
		__tostring = function()
			return "Sub"
		end,
		__index = super,
	})
	Sub.__index = Sub
	function Sub.new(...)
		local self = setmetatable({}, Sub)
		return self:constructor(...) or self
	end
	function Sub:constructor(...)
		super.constructor(self, ...)
		self.r = 1
	end
end
print(Sub.v, Sub.new().x)
local G
do
	G = {}
	function G:constructor()
	end
end
local g = nil
print(g)
local Ev
do
	Ev = setmetatable({}, {
		__tostring = function()
			return "Ev"
		end,
	})
	Ev.__index = Ev
	function Ev.new(...)
		local self = setmetatable({}, Ev)
		return self:constructor(...) or self
	end
	function Ev:constructor()
		self.kind = 0
	end
	function Ev:at(k)
		return k == 1
	end
end
print(Ev.new():at(1), "q")
local Out = {}
do
	local _container = Out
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
			self.m = 1
		end
	end
	_container.C = C
end
local oc = Out.C.new().m
print(oc, 4)
return nil
