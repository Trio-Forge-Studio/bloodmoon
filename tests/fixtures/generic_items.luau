-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What an item of a generic array takes.
local N0 = {}
do
	local _container = N0
	local f = function(x)
		return x[1]
	end
	_container.f = f
end
local N1 = {}
do
	local _container = N1
	local f = function(x)
		return x[1]
	end
	_container.f = f
end
local N2 = {}
do
	local _container = N2
	local f = function(x)
		return x[1]
	end
	_container.f = f
end
local N3 = {}
do
	local _container = N3
	local f = function(x)
		return "a"
	end
	_container.f = f
end
local N4 = {}
do
	local _container = N4
	local f = function(x)
		return "a"
	end
	_container.f = f
end
local N5 = {}
do
	local _container = N5
	local f = function(x, i)
		return x[i + 1]
	end
	_container.f = f
end
local N6 = {}
do
	local _container = N6
	local f = function(x, i)
		return "a"
	end
	_container.f = f
end
local N7 = {}
do
	local _container = N7
	local f = function(x, i)
		return x[i + 1]
	end
	_container.f = f
end
local N8 = {}
do
	local _container = N8
	local f = function(x)
		return "a"
	end
	_container.f = f
end
local N9 = {}
do
	local _container = N9
	local f = function(x)
		return "a"
	end
	_container.f = f
end
local N10 = {}
do
	local _container = N10
	local f = function(x)
		return x.a
	end
	_container.f = f
end
local N11 = {}
do
	local _container = N11
	local f = function(x)
		return x.a
	end
	_container.f = f
end
local N12 = {}
do
	local _container = N12
	local f = function(x)
		return "a"
	end
	_container.f = f
end
local N13 = {}
do
	local _container = N13
	local f = function(x)
		return x[1]
	end
	_container.f = f
end
local N14 = {}
do
	local _container = N14
	local f = function(x)
		return "a"
	end
	_container.f = f
end
local N15 = {}
do
	local _container = N15
	local f = function(x)
		return x[2]
	end
	_container.f = f
end
local N16 = {}
do
	local _container = N16
	local f = function(x)
		return 1
	end
	_container.f = f
end
local N17 = {}
do
	local _container = N17
	local f = function(x)
		return x[1]
	end
	_container.f = f
end
local N18 = {}
do
	local _container = N18
	local f = function(x)
		return x[1]
	end
	_container.f = f
end
local N19 = {}
do
	local _container = N19
	local f = function(x)
		return x[1]
	end
	_container.f = f
end
local N20 = {}
do
	local _container = N20
	local function f(x)
		return x[math.random(0, #x - 1) + 1]
	end
	_container.f = f
end
local N21 = {}
do
	local _container = N21
	local function f(x)
		x[1] = "a"
	end
	_container.f = f
end
local N22 = {}
do
	local _container = N22
	local function f(x, y)
		x[1] = y
		local z = y
	end
	_container.f = f
end
local N23 = {}
do
	local _container = N23
	local function f(x, y)
		x.a = y
		x.a = "a"
	end
	_container.f = f
end
local N24 = {}
do
	local _container = N24
	local function f(x, g)
		g(x[1])
		g("a")
		for _, v in x do
			g(v)
		end
		local _arg0 = function(v)
			return g(v)
		end
		for _k, _v in x do
			_arg0(_v, _k - 1, x)
		end
	end
	_container.f = f
end
local N25 = {}
do
	local _container = N25
	local function f(x)
		return "a"
	end
	_container.f = f
end
local N26 = {}
do
	local _container = N26
	local function f(x)
		return x[1][1]
	end
	_container.f = f
end
local function case27()
	local function f(x)
		return {
			v = "a",
		}
	end
end
local function case28()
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
		function C:constructor(x)
			self.x = x
		end
		function C:first()
			return self.x[1]
		end
		function C:rnd()
			return self.x[n + 1]
		end
	end
end
local N29 = {}
do
	local _container = N29
	local function f(x, i)
		return x[i]
	end
	_container.f = f
end
return {
	N0 = N0,
	N1 = N1,
	N2 = N2,
	N3 = N3,
	N4 = N4,
	N5 = N5,
	N6 = N6,
	N7 = N7,
	N8 = N8,
	N9 = N9,
	N10 = N10,
	N11 = N11,
	N12 = N12,
	N13 = N13,
	N14 = N14,
	N15 = N15,
	N16 = N16,
	N17 = N17,
	N18 = N18,
	N19 = N19,
	N20 = N20,
	N21 = N21,
	N22 = N22,
	N23 = N23,
	N24 = N24,
	N25 = N25,
	N26 = N26,
	N29 = N29,
}
