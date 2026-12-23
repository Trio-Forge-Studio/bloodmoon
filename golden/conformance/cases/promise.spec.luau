-- CASE 2
-- Compiled with roblox-ts v3.0.0
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local foo = TS.async(function()
			return "foo"
		end)
		local bar = TS.async(function()
			return (TS.await(foo())) .. "bar"
		end)
		local success, value = bar():await()
		expect(success).to.equal(true)
		expect(value).to.equal("foobar")
	end
end
return {
	test = test,
}
-- CASE 16
-- Compiled with roblox-ts v3.0.0
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local foo = TS.async(function()
			return "foo"
		end)
		local bar = TS.async(function()
			return (TS.await(foo())) .. "bar"
		end)
		local success, value = bar():await()
		expect(success).to.equal(true)
		expect(value).to.equal("foobar")
	end
end
return {
	test = test,
}
-- CASE 30
-- Compiled with roblox-ts v3.0.0
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local foo = TS.async(function()
			return "foo"
		end)
		local bar = TS.async(function()
			return (TS.await(foo())) .. "bar"
		end)
		local success, value = bar():await()
		expect(success).to.equal(true)
		expect(value).to.equal("foobar")
	end
end
return {
	test = test,
}
-- CASE 38
-- Compiled with roblox-ts v3.0.0
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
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
	end
end
return {
	test = test,
}
-- CASE 53
-- Compiled with roblox-ts v3.0.0
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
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
	end
end
return {
	test = test,
}
