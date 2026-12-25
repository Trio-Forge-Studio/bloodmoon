-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What patterns take: cases that TypeScript's own tests led to, each in a block of its own.
local function targets(o, b, an, tn, rec)
	do
		local x
		local _binding = b
		x = _binding[1]
	end
	do
		local x
		local _binding = b
		x = _binding[1]
	end
	do
		local x
		local _binding = b
		x = table.move(_binding, 1, #_binding, 1, {})
	end
	do
		local x
		local y
		local _binding = b
		local _binding_1 = _binding[1]
		if _binding_1 == nil then
			_binding_1 = 1
		end
		x = _binding_1
		local _binding_2 = _binding[2]
		if _binding_2 == nil then
			_binding_2 = 2
		end
		y = _binding_2
	end
	do
		local x
		local y
		local _binding = b
		x = _binding[1]
		y = 1
	end
	do
		local x
		local y
		local _binding = o
		x = _binding.x
		y = _binding.y
	end
	do
		local x
		local _binding = o
		local _rest = {}
		for _key, _value in _binding do
			_rest[_key] = _value
		end
		x = _rest
	end
	do
		local x
		local _binding = {
			a = o,
		}
		local _binding_1 = _binding.a
		local _rest = {}
		for _key, _value in _binding_1 do
			_rest[_key] = _value
		end
		x = _rest
	end
	do
		local x
		for _, _binding in { o } do
			local _rest = {}
			for _key, _value in _binding do
				_rest[_key] = _value
			end
			x = _rest
			print(1)
		end
	end
	do
		local x
		local y
		for _, _binding in { b } do
			x = _binding[1]
			y = _binding[2]
			print(1)
		end
	end
end
local function parts(o, b, an, tn, rec)
	do
		local _condition = tn[1]
		if _condition ~= 0 and _condition == _condition and _condition then
			_condition = tn[2]
		end
		if _condition ~= 0 and _condition == _condition and _condition ~= "" and _condition then
			local c0 = tn[1]
			local c1 = tn[2]
			local _binding = tn
			c0 = _binding[1]
			c1 = _binding[2]
		end
	end
	do
		local _value = tn[1]
		if _value ~= 0 and _value == _value and _value then
			local c0
			local _binding = tn
			c0 = _binding[1]
		end
	end
	do
		local _value = tn[2]
		if _value ~= "" and _value then
			local c0
			local _binding = tn
			c0 = _binding[2]
		end
	end
	do
		local _value = rec.p[1]
		if _value ~= 0 and _value == _value and _value then
			local c0
			local _binding = rec.p
			c0 = _binding[1]
		end
	end
	do
		local _value = rec.p[1]
		if _value ~= 0 and _value == _value and _value then
			local c0
			local _binding = rec
			local _binding_1 = _binding.p
			c0 = _binding_1[1]
		end
	end
	do
		local _value = rec.q
		if _value ~= "" and _value then
			local c0
			c0 = rec.q
		end
	end
	do
		local _value = rec.p[1]
		if _value ~= 0 and _value == _value and _value then
			local c0
			local _binding = rec
			local _binding_1 = _binding.p
			c0 = _binding_1[1]
		end
	end
	do
		local _value = rec.p[1]
		if _value ~= 0 and _value == _value and _value then
			local c0
			local _binding = rec.p
			c0 = _binding[1]
		end
	end
	do
		local t = { 1, nil }
		local _value = t[1]
		if _value ~= 0 and _value == _value and _value then
			local c0
			local _binding = t
			c0 = _binding[1]
		end
	end
	do
	end
	do
		local function f(a)
		end
	end
	do
		local function f(a)
		end
	end
	do
		local _binding = {}
		local _binding_1 = _binding.a
		if _binding_1 == nil then
			_binding_1 = {
				m = "x",
			}
		end
		local m = _binding_1.m
	end
	do
		local function f(_param)
			local _binding = _param[1]
			if _binding == nil then
				_binding = {}
			end
			local a = _binding.a
			if a == nil then
				a = 1
			end
		end
	end
end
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
		self.p = 1
		self.q = { {
			a = 1,
		} }
		self.r = 2
		self.s = 3
	end
end
local function keys(t2, t4, u2, kp, o, ab, str)
	do
		local fn2 = function(_param)
			local headers = _param.headers
			if headers == nil then
				headers = {}
			end
		end
		fn2({
			headers = {
				foo = 1,
			},
		})
	end
	do
		local function fn2(_param)
			local headers = _param.headers
			if headers == nil then
				headers = {}
			end
		end
		fn2({
			headers = {
				foo = 1,
			},
		})
	end
	do
		local fn2 = function(headers)
			if headers == nil then
				headers = {}
			end
		end
		fn2({
			foo = 1,
		})
	end
	do
		local fn2 = function(_param)
			local headers = _param[1]
			if headers == nil then
				headers = {}
			end
		end
		fn2({ {
			foo = 1,
		} })
	end
	do
		local fn2 = function(_param)
			local _binding = _param.h
			local k = _binding.k
			if k == nil then
				k = {}
			end
		end
		fn2({
			h = {
				k = {
					foo = 1,
				},
			},
		})
	end
	do
		local fn2 = function(_param)
			if _param == nil then
				_param = {}
			end
			local headers = _param.headers
			if headers == nil then
				headers = {}
			end
		end
		fn2({
			headers = {
				foo = 1,
			},
		})
	end
	do
		local fn2 = function(_param)
			local headers = _param.headers
			if headers == nil then
				headers = {}
			end
		end
		fn2({
			headers = {
				foo = 1,
			},
		})
	end
	do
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
			end
			function Q:m(_param)
				local headers = _param.headers
				if headers == nil then
					headers = {}
				end
			end
		end
		Q.new():m({
			headers = {
				foo = 1,
			},
		})
	end
	do
		local q = {
			m = function(self, _param)
				local headers = _param.headers
				if headers == nil then
					headers = {}
				end
			end,
		}
		q:m({
			headers = {
				foo = 1,
			},
		})
	end
	do
		local h = {}
		h = {
			foo = 1,
		}
	end
	do
		local hh = ({}).hh
		if hh == nil then
			hh = {}
		end
		hh = {
			foo = 1,
		}
	end
	do
		local _binding = P.new()
		local p1 = _binding.s
	end
	do
		local _ = P.new().p
		local _1 = P.new()[kp]
	end
	do
		local x
		x = ab.x
		if x == nil then
			x = undefined
		end
	end
	do
		local a = t4[1]
		local b = t4[2]
		local c = t4[3]
	end
	do
		local a = t4[1]
		local b = t4[2]
		local c = t4[3]
		local d = t4[4]
	end
	do
		local a = t2[1]
		local b = t2[2]
		local c = t2[3]
		if c == nil then
			c = 1
		end
	end
	do
		local a
		local b
		local c
		local _binding = t4
		a = _binding[1]
		b = _binding[2]
		c = _binding[3]
	end
	do
		local c = t2[2]
	end
	do
		local c = t4[3]
	end
	do
		local c = t4[3]
	end
	do
		local _binding = {
			x = 1,
			[str] = 1,
		}
		local x = _binding.x
		local _rest = {}
		for _key, _value in _binding do
			if _key ~= "x" then
				_rest[_key] = _value
			end
		end
		local r = _rest
	end
	do
		local a = 1
		local _binding = { 9, 7, 5 }
		local _key = a
		local b = _binding[_key + 1]
		local bb = b
	end
	do
		local a = 1
		local _binding = {}
		local _binding_1 = _binding.q
		if _binding_1 == nil then
			_binding_1 = { 9, 7, 5 }
		end
		local _key = a
		local b = _binding_1[_key + 1]
		local bb = b
	end
	do
		local a = 1
		local _binding = {
			q = { 9, 7, 5 },
		}
		local _binding_1 = _binding.q
		local _key = a
		local b = _binding_1[_key + 1]
		local bb = b
	end
end
local function defaults(ab, ax, nu, str, o)
	do
		local x
		x = ax.x
		if x == nil then
			x = undefined
		end
	end
	do
		local x
		local z
		local _binding = {}
		local _binding_1 = _binding.x
		if _binding_1 == nil then
			_binding_1 = undefined
		end
		x = _binding_1
		z = _binding.z
	end
	do
		local x
		x = ax.x
		if x == nil then
			x = nil
		end
	end
	do
		local x
		x = ax.x
		if x == nil then
			x = nil
		end
	end
	do
		local x = 0
		local k = 2
		x = ax.x
		if x == nil then
			x = k
		end
	end
	do
		local x
		for _, _binding in { ax } do
			local _binding_1 = _binding.x
			if _binding_1 == nil then
				_binding_1 = nil
			end
			x = _binding_1
			print(x)
		end
	end
	do
		local x
		local f = function()
			return 1
		end
		x = ({}).x
		if x == nil then
			x = f
		end
	end
	do
		local x
		x = ({}).x
		if x == nil then
			x = print
		end
	end
	do
		local x
		x = nu.x
		if x == nil then
			x = 1
		end
	end
	do
		local x
		x = ax.x
		if x == nil then
			x = nil
		end
	end
	do
		local function f(t)
			local _rest = {}
			for _key, _value in t do
				_rest[_key] = _value
			end
			local r = _rest
			r:m()
		end
	end
	do
		local function f(_param)
			local k = _param.k
			if k == nil then
				k = {}
			end
		end
		f({
			k = 1,
		})
		f({
			k = "a",
		})
		f({
			k = {
				a = 1,
			},
		})
		f({})
	end
	do
		local s = 1
		local _binding = {
			s = 1,
		}
		local _binding_1 = _binding.s
		if _binding_1 == nil then
			_binding_1 = 5
		end
		s = _binding_1
	end
	do
	end
	do
	end
	do
	end
end
return {
	targets = targets,
	parts = parts,
	keys = keys,
	defaults = defaults,
}
