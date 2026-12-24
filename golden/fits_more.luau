-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local function f7(_param)
		if _param == nil then
			_param = {
				a = {},
			}
		end
		local _binding = _param.a
		local x = _binding.x
		if x == nil then
			x = 0
		end
		return x
	end
	f7({
		a = {
			x = 1,
		},
	})
end
do
	local function f7(_param)
		if _param == nil then
			_param = {
				a = {},
			}
		end
		local _binding = _param.a
		local x = _binding.x
		if x == nil then
			x = 0
		end
		return x
	end
	f7({
		a = {},
	})
	f7({
		a = {
			x = "",
		},
	})
end
do
	local function f7(_param)
		if _param == nil then
			_param = {
				a = {},
			}
		end
		local _binding = _param.a
		if _binding == nil then
			_binding = {}
		end
		local x = _binding.x
		if x == nil then
			x = 0
		end
		return x
	end
	f7({
		a = {
			x = 1,
		},
	})
	f7({})
end
do
	local function f7(_param)
		if _param == nil then
			_param = {}
		end
		local _binding = _param.a
		if _binding == nil then
			_binding = {}
		end
		local x = _binding[1]
		if x == nil then
			x = 0
		end
		return x
	end
	f7({
		a = { 1 },
	})
end
do
	local function f7(_param)
		if _param == nil then
			_param = { "a" }
		end
		local x = _param[1]
		local y = _param[2]
		if y == nil then
			y = 1
		end
		return x
	end
	f7({ "a", 1 })
	f7({ "a" })
end
do
	local _binding = {
		a = {},
	}
	local _binding_1 = _binding.a
	local x = _binding_1.x
	if x == nil then
		x = 0
	end
	print(x)
end
do
	local a
	local b
	local _binding = { "", 1 }
	local _binding_1 = table.move(_binding, 1, #_binding, 1, {})
	a = _binding_1[1]
	local _binding_2 = _binding_1[2]
	if _binding_2 == nil then
		_binding_2 = 0
	end
	b = _binding_2
	print(a, b)
end
do
	local a
	local b
	a, b = "", 1
	print(a, b)
end
do
	local a
	local b
	a = ""
	local _binding = nil
	if _binding == nil then
		_binding = 0
	end
	b = _binding
	print(a, b)
end
do
	local function g(...)
		local a = { ... }
		return a
	end
	g(unpack(pair))
end
do
	local function g(...)
		local a = { ... }
		return a
	end
	local r = g(unpack(pair))
	print(r)
end
do
	local function g(...)
		local a = { ... }
		return a
	end
	local r = g(unpack(t3))
	print(r)
end
do
	local function g(...)
		local a = { ... }
		return a
	end
	local r = g(unpack(t3))
	print(r)
end
do
	local function g(a, b)
	end
	g(unpack({ 1, 2 }))
end
do
	local function g(a, b)
	end
	g(unpack({ 1, 2 }))
end
do
	local function g(a, b)
	end
	g(unpack({ 1, 2 }))
end
do
	(function(...)
		local args = { ... }
		return print(args)
	end)(unpack(t3))
end
do
	(function(a, b)
		return print(a, b)
	end)(unpack(t3))
end
do
	(function(a, ...)
		local b = { ... }
		return print(a, b)
	end)(1, "a", true)
end
do
	(function(a, b)
		return print(a, b)
	end)(1)
end
do
	local r = (function(...)
		local args = { ... }
		return args
	end)(1, "2")
	print(r)
end
do
	(function(a, b)
		print(a, b)
	end)(1, "a")
end
do
	local x = { 1, 2 }
end
do
	local G
	do
		G = setmetatable({}, {
			__tostring = function()
				return "G"
			end,
		})
		G.__index = G
		function G.new(...)
			local self = setmetatable({}, G)
			return self:constructor(...) or self
		end
		function G:constructor(a)
			self.x = a
			local s = self
			print(s.x)
		end
	end
end
do
	local P
	do
		P = setmetatable({}, {
			__tostring = function()
				return "P"
			end,
		})
		P.__index = P
		function P.new(...)
			local self = setmetatable({}, P)
			return self:constructor(...) or self
		end
		function P:constructor()
			self.v = 1
		end
	end
	local Q
	do
		local super = P
		Q = setmetatable({}, {
			__tostring = function()
				return "Q"
			end,
			__index = super,
		})
		Q.__index = Q
		function Q.new(...)
			local self = setmetatable({}, Q)
			return self:constructor(...) or self
		end
		function Q:constructor(...)
			super.constructor(self, ...)
		end
		function Q:m()
			return self.v
		end
		function Q:n(q)
			return q.v
		end
	end
end
do
	local P
	do
		P = setmetatable({}, {
			__tostring = function()
				return "P"
			end,
		})
		P.__index = P
		function P.new(...)
			local self = setmetatable({}, P)
			return self:constructor(...) or self
		end
		function P:constructor()
			self.v = 1
		end
		function P:m()
			return self.v
		end
	end
end
do
	local P
	do
		P = setmetatable({}, {
			__tostring = function()
				return "P"
			end,
		})
		P.__index = P
		function P.new(...)
			local self = setmetatable({}, P)
			return self:constructor(...) or self
		end
		function P:constructor()
			self.v = 1
		end
	end
	local function f(self)
		return self.v
	end
end
do
	for _, i in {} do
		print(i.x)
	end
end
return nil
