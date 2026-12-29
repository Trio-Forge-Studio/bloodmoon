-- Compiled with roblox-ts v3.0.0-dev-d850993
local inner = {
	q = 1,
}
local pub = {
	p = inner,
}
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
end
local Kp
do
	Kp = setmetatable({}, {
		__tostring = function()
			return "Kp"
		end,
	})
	Kp.__index = Kp
	function Kp.new(...)
		local self = setmetatable({}, Kp)
		return self:constructor(...) or self
	end
	function Kp:constructor()
		self.b = 1
	end
end
local En
do
	local _inverse = {}
	En = setmetatable({}, {
		__index = _inverse,
	})
	En.A = 0
	_inverse[0] = "A"
	En.B = 1
	_inverse[1] = "B"
end
local Ep
do
	local _inverse = {}
	Ep = setmetatable({}, {
		__index = _inverse,
	})
	Ep.A = 0
	_inverse[0] = "A"
	Ep.B = 1
	_inverse[1] = "B"
end
local function fn(x)
	return x
end
local function fp(x)
	return x
end
local arrow = function(x)
	return x
end
local un = 1
local lit = "a"
local Sp = {}
do
	local _container = Sp
	local v = 1
	_container.v = v
end
local r1 = {}
local r2 = {}
local r3 = {}
local r4 = {}
local r5 = {}
local r6 = {}
local r7 = {}
local r8 = {}
local r9 = {}
local r10 = {}
local function rf(x, y)
	if y == nil then
		y = {}
	end
	return {
		z = x,
	}
end
local r11 = {
	fn = fn,
	a = { fn },
	b = fn,
}
local function twice(x)
	return x
end
local r12 = {
	twice = twice,
}
local listed = {
	q = 1,
}
local Listed
do
	Listed = setmetatable({}, {
		__tostring = function()
			return "Listed"
		end,
	})
	Listed.__index = Listed
	function Listed.new(...)
		local self = setmetatable({}, Listed)
		return self:constructor(...) or self
	end
	function Listed:constructor()
		self.a = 1
	end
end
local r13 = {}
return {
	fp = fp,
	rf = rf,
	pub = pub,
	Kp = Kp,
	Ep = Ep,
	r1 = r1,
	r2 = r2,
	r3 = r3,
	r4 = r4,
	r5 = r5,
	r6 = r6,
	r7 = r7,
	r8 = r8,
	r9 = r9,
	r10 = r10,
	r11 = r11,
	r12 = r12,
	l1 = listed,
	l2 = listed,
	L1 = Listed,
	L2 = Listed,
	Listed = Listed,
	r13 = r13,
}
