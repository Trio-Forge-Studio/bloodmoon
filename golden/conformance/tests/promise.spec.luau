-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
return function()
	it("should lower Promise.then to andThen", function()
		local success, value = TS.Promise.resolve(1):andThen(function(value)
			return value + 1
		end):await()
		expect(success).to.equal(true)
		expect(value).to.equal(2)
	end)
	it("should allow async function declarations", function()
		local foo = TS.async(function()
			return "foo"
		end)
		local bar = TS.async(function()
			return (TS.await(foo())) .. "bar"
		end)
		local success, value = bar():await()
		expect(success).to.equal(true)
		expect(value).to.equal("foobar")
	end)
	it("should allow async function expressions", function()
		local foo = TS.async(function()
			return "foo"
		end)
		local bar = TS.async(function()
			return (TS.await(foo())) .. "bar"
		end)
		local success, value = bar():await()
		expect(success).to.equal(true)
		expect(value).to.equal("foobar")
	end)
	it("should allow async arrow function expressions", function()
		local foo = TS.async(function()
			return "foo"
		end)
		local bar = TS.async(function()
			return (TS.await(foo())) .. "bar"
		end)
		local success, value = bar():await()
		expect(success).to.equal(true)
		expect(value).to.equal("foobar")
	end)
	it("should allow async static class methods", function()
		local X
		do
			X = setmetatable({}, {
				__tostring = function()
					return "X"
				end,
			})
			X.__index = X
			function X.new(...)
				local self = setmetatable({}, X)
				return self:constructor(...) or self
			end
			function X:constructor()
			end
			X.foo = TS.async(function(self)
				return "foo"
			end)
			X.bar = TS.async(function(self)
				return (TS.await(self:foo())) .. "bar"
			end)
		end
		local success, value = X:bar():await()
		expect(success).to.equal(true)
		expect(value).to.equal("foobar")
	end)
	it("should not run code after cancellation", function()
		local thread
		local foo = TS.async(function()
			thread = coroutine.running()
			coroutine.yield()
		end)
		local promise = foo()
		promise:cancel()
		local success = promise:await()
		expect(success).to.equal(false)
		expect(coroutine.status(thread) == "dead").to.equal(true)
	end)
	it("should allow async class methods", function()
		local X
		do
			X = setmetatable({}, {
				__tostring = function()
					return "X"
				end,
			})
			X.__index = X
			function X.new(...)
				local self = setmetatable({}, X)
				return self:constructor(...) or self
			end
			function X:constructor()
			end
			X.foo = TS.async(function(self)
				return "foo"
			end)
			X.bar = TS.async(function(self)
				return (TS.await(self:foo())) .. "bar"
			end)
		end
		local success, value = X.new():bar():await()
		expect(success).to.equal(true)
		expect(value).to.equal("foobar")
	end)
end
