-- CASE 26
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function original(value)
			return value + 1
		end
		local assigned = original
		local callback = function(value)
			return value + 1
		end
		local plain = callback
		expect(assigned(41)).to.equal(42)
		expect(callback(41)).to.equal(42)
		expect(plain(41)).to.equal(42)
		local object = {
			value = 10,
			callback = callback,
			method = function(self, value)
				return self.value + value
			end,
		}
		expect(object.callback(41)).to.equal(42)
		expect(object:method(32)).to.equal(42)
		expect(object.callback(41)).to.equal(42)
		expect(object.method(object, 32)).to.equal(42)
		local optional = (function()
			return object
		end)()
		local _result = optional
		if _result ~= nil then
			_result = _result.callback(41)
		end
		expect(_result).to.equal(42)
		local _result_1 = optional
		if _result_1 ~= nil then
			_result_1 = _result_1:method(32)
		end
		expect(_result_1).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 56
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local Example
		do
			Example = setmetatable({}, {
				__tostring = function()
					return "Example"
				end,
			})
			Example.__index = Example
			function Example.new(...)
				local self = setmetatable({}, Example)
				return self:constructor(...) or self
			end
			function Example:constructor()
			end
			function Example:method(value)
				return value + 1
			end
		end
		local object = Example.new()
		local optional = (function()
			return object
		end)()
		expect(object:method(41)).to.equal(42)
		expect(object.method(object, 41)).to.equal(42)
		local _result = optional
		if _result ~= nil then
			_result = _result:method(41)
		end
		expect(_result).to.equal(42)
		local _self = object
		local _result_1 = _self.method
		if _result_1 ~= nil then
			_result_1 = _result_1(_self, 41)
		end
		expect(_result_1).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 71
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function make()
			return {
				method = function(self, value)
					return value + 1
				end,
			}
		end
		local object = make()
		expect(object:method(41)).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 84
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function make()
			local callback = function(self, value)
				return value + 1
			end
			return {
				callback = callback,
			}
		end
		local object = make()
		expect(object:callback(41)).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 94
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function make()
			local callback = function(self, value)
				return value + 1
			end
			return {
				callback = callback,
			}
		end
		local object = make()
		expect(object:callback(41)).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 105
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function make(result)
			local callback = function()
				return result
			end
			return {
				callback = callback,
			}
		end
		local object = make(42)
		expect(object.callback()).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 115
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function make()
			return {
				method = function(self, value)
					return value + 1
				end,
			}
		end
		local object = make()
		expect(object:method(41)).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 128
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function make()
			return {
				method = function(self, value)
					return value + 1
				end,
				wrapped = function(self, value)
					return value + 1
				end,
			}
		end
		local object = make()
		expect(object:method(41)).to.equal(42)
		expect(object.method(object, 41)).to.equal(42)
		local _self = object
		local _result = _self.method
		if _result ~= nil then
			_result = _result(_self, 41)
		end
		expect(_result).to.equal(42)
		expect(object:wrapped(41)).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 147
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local order = {}
		local callback = function(...)
			local values = { ... }
			return values[1] + values[2]
		end
		local function getCallback()
			table.insert(order, "callee")
			return callback
		end
		local function getValues()
			table.insert(order, "arguments")
			return 20, 22
		end
		expect(getCallback()(getValues())).to.equal(42)
		expect(table.concat(order, ",")).to.equal("callee,arguments")
		local absent = (function()
			return nil
		end)()
		local _result = absent
		if _result ~= nil then
			_result = _result(getValues())
		end
		expect(_result).to.equal(nil)
		expect(table.concat(order, ",")).to.equal("callee,arguments")
	end
end
return {
	test = test,
}
-- CASE 168
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function add(_param, _param_1)
			local first = _param[1]
			local second = _param_1.second
			return first + second
		end
		expect(add({ 1 }, {
			second = 2,
		})).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 176
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function call(callback)
			local object = {
				callback = callback,
			}
			return object.callback()
		end
		expect(call(function()
			return 42
		end)).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 185
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local defaults = 0
		local function read(_, value)
			if value == nil then
				defaults += 1
				value = defaults
			end
			return value
		end
		expect(read(10, 42)).to.equal(42)
		expect(defaults).to.equal(0)
		expect(read(10)).to.equal(1)
		expect(defaults).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 197
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function foo()
			return true
		end
		expect(foo()).to.be.ok()
	end
end
return {
	test = test,
}
-- CASE 204
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function add(a, b)
			return a + b
		end
		expect(add(123, 456)).to.equal(579)
	end
end
return {
	test = test,
}
-- CASE 211
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function doStuff(doIHaveToMom)
			if doIHaveToMom then
				return "cleans room"
			else
				return nil
			end
		end
		expect(doStuff(true)).to.equal("cleans room")
		expect(doStuff(false)).never.to.be.ok()
	end
end
return {
	test = test,
}
-- CASE 224
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function addAndMultiply(a, b)
			local sum = a + b
			local product = a * b
			return { sum, product }
		end
		local _binding = addAndMultiply(5, 6)
		local x = _binding[1]
		local y = _binding[2]
		expect(x).to.equal(11)
		expect(y).to.equal(30)
	end
end
return {
	test = test,
}
-- CASE 237
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function addAll(...)
			local n = { ... }
			local sum = 0
			for _, value in n do
				sum += value
			end
			return sum
		end
		expect(addAll()).to.equal(0)
		expect(addAll(1)).to.equal(1)
		expect(addAll(1, 2, 3)).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 250
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function addSeven(n)
			if n == nil then
				n = 5
			end
			return n + 7
		end
		expect(addSeven()).to.equal(12)
		expect(addSeven(7)).to.equal(14)
	end
end
return {
	test = test,
}
-- CASE 258
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		expect((function()
			return 123
		end)()).to.equal(123)
	end
end
return {
	test = test,
}
-- CASE 266
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		expect((function()
			return 456
		end)()).to.equal(456)
	end
end
return {
	test = test,
}
-- CASE 274
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function foo(_param)
			local a = _param.a
			return a * 2
		end
		expect(foo({
			a = 4,
		})).to.equal(8)
		local function bar(_param)
			local a = _param[1]
			local b = _param[2]
			return a * b
		end
		expect(bar({ 4, 7 })).to.equal(28)
	end
end
return {
	test = test,
}
-- CASE 286
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function foo(x, y, z)
			return `{x}, {y}, {z}`
		end
		expect(foo(1, 2, 3)).to.equal("1, 2, 3")
	end
end
return {
	test = test,
}
-- CASE 293
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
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
				self.e = function(n)
					expect(n).to.equal(5)
				end
				self.f = function(self, n)
					expect(TS.instanceof(self, A)).to.equal(true)
					expect(n).to.equal(5)
				end
				self.g = function(n)
					expect(n).to.equal(5)
				end
			end
			function A.a(n)
				expect(self).to.equal(nil)
				expect(n).to.equal(5)
			end
			function A:b(n)
				expect(self).to.equal(A)
				expect(n).to.equal(5)
			end
			function A:c(n)
				expect(n).to.equal(5)
			end
			function A.d(n)
				expect(self).to.equal(nil)
				expect(n).to.equal(5)
			end
			function A:h(n)
				expect(TS.instanceof(self, A)).to.equal(true)
				expect(n).to.equal(5)
			end
		end
		local o
		o = {
			a = function(n)
				expect(self).to.equal(nil)
				expect(n).to.equal(5)
			end,
			b = function(self, n)
				expect(self).to.equal(o)
				expect(n).to.equal(5)
			end,
			c = function(n)
				expect(self).to.equal(nil)
				expect(n).to.equal(5)
			end,
			d = function(self, n)
				expect(self).to.equal(o)
				expect(n).to.equal(5)
			end,
			e = function(n)
				expect(n).to.equal(5)
			end,
			f = function(self, n)
				expect(self).to.equal(o)
				expect(n).to.equal(5)
			end,
			g = function(self, n)
				expect(self).to.equal(o)
				expect(n).to.equal(5)
			end,
		}
		local function f(n)
			-- expect(this).to.equal(undefined);
			expect(n).to.equal(5)
		end
		local g = function(n)
			-- expect(this).to.equal(undefined);
			expect(n).to.equal(5)
		end
		A.a(5)
		A:b(5)
		A:c(5)
		local a = A.new()
		a.d(5)
		a.e(5)
		a:f(5)
		a.g(5)
		a:h(5)
		o.a(5)
		o:b(5)
		o.c(5)
		o:d(5)
		o.e(5)
		o:f(5)
		o:g(5)
		expect(N:a(5)).to.equal(5)
		expect(N.b(5)).to.equal(5)
		expect(N.c(5)).to.equal(5)
		expect(N.d(5)).to.equal(5)
		expect(N:e(5)).to.equal(5)
		expect(N.f(5)).to.equal(5)
		expect(N.g(5)).to.equal(5)
		f(5)
		g(5);
		(function(n)
			expect(n).to.equal(5)
		end)(5);
		({
			x = function(self, n)
				expect(n).to.equal(5)
			end,
		}):x(5);
		({
			x = function(n)
				expect(n).to.equal(5)
			end,
		}).x(5);
		({
			x = function(self, n)
				expect(n).to.equal(5)
			end,
		}):x(5);
		(function(n)
			expect(n).to.equal(5)
		end)(5)
		local obj = {
			saferNum = function(n)
				return if n == n and n > 0 then n else 0
			end,
		}
		local saferNum = obj.saferNum
		expect(saferNum(5)).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 429
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function foo(a, b, c)
			return { a, b, c }
		end
		local result = foo(123, "abc", true)
		expect(result[1]).to.equal(123)
		expect(result[2]).to.equal("abc")
		expect(result[3]).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 439
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local function foo()
		end
		expect(tonumber((foo()))).to.equal(nil)
	end
end
return {
	test = test,
}
-- CASE 444
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local args = { "123", "456" }
		expect((select(2, select(1, unpack(args))))).to.equal("456")
	end
end
return {
	test = test,
}
-- CASE 449
-- Compiled with roblox-ts v3.0.0-dev-d850993
local N = {}
do
	local _container = N
	local a = function(self, n)
		return n
	end
	_container.a = a
	local b = function(n)
		return n
	end
	_container.b = b
	local c = function(n)
		return n
	end
	_container.c = c
	local d = function(n)
		return n
	end
	_container.d = d
	local function e(self, n)
		return n
	end
	_container.e = e
	local function f(n)
		return n
	end
	_container.f = f
	local function g(n)
		return n
	end
	_container.g = g
end
local function test()
	do
		local array = { 1, 2, 3, 4, 5 }
		local args = { function(value, accum)
			return value + accum
		end, 10 }
		local _spread0, _spread1 = unpack(args)
		-- ▼ ReadonlyArray.reduce ▼
		local _result = _spread1
		for _i = 1, #array do
			_result = _spread0(_result, array[_i], _i - 1, array)
		end
		-- ▲ ReadonlyArray.reduce ▲
		local sum = _result
		expect(sum).to.equal(25)
	end
end
return {
	test = test,
}
