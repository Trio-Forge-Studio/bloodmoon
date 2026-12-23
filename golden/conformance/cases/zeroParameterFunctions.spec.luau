-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function run(implementation)
			return ({
				implementation = implementation,
			}):implementation(100)
		end
		local function declared()
			return 40
		end
		local arrow = function()
			return 41
		end
		local expression = function()
			return 42
		end
		expect(run(declared)).to.equal(40)
		expect(run(arrow)).to.equal(41)
		expect(run(expression)).to.equal(42)
		expect(run(function()
			return 43
		end)).to.equal(43)
		expect(run(function()
			return 44
		end)).to.equal(44)
		local function withoutReceiver()
			return 45
		end
		expect(run(withoutReceiver)).to.equal(45)
		local object = {
			declared = declared,
			arrow = arrow,
			expression = expression,
		}
		expect(object:declared()).to.equal(40)
		expect(object:arrow()).to.equal(41)
		expect(object:expression()).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 43
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function overloaded()
			return 42
		end
		local object = {
			implementation = overloaded,
		}
		expect(object:implementation(100)).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 54
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function mockImplementation(implementation)
			return {
				implementation = implementation,
			}
		end
		local throwing = mockImplementation(function()
			error("rate-limited")
		end)
		expect(function()
			return throwing:implementation()
		end).to.throw("rate-limited")
		local noop = mockImplementation(function() end)
		expect(function()
			return noop:implementation()
		end).never.to.throw()
	end
end
return {
	test = test,
}
-- CASE 68
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local implementation = function()
			return 40
		end
		expect(implementation(nil, 100)).to.equal(40)
		implementation = function()
			return 41
		end
		expect(implementation(nil, 100)).to.equal(41)
		local function make()
			return function()
				return 42
			end
		end
		local function run(callback)
			if callback == nil then
				callback = function()
					return 43
				end
			end
			return callback(nil, 100)
		end
		local callbacks = { function()
			return 44
		end }
		expect(make()(nil, 100)).to.equal(42)
		expect(run()).to.equal(43)
		expect(callbacks[1](callbacks, 100)).to.equal(44)
	end
end
return {
	test = test,
}
-- CASE 88
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local object = {
			method = function()
				return 41
			end,
			explicit = (function()
				return 42
			end),
		}
		expect(object:method(100)).to.equal(41)
		expect(object:explicit()).to.equal(42)
		object.method = function()
			return 43
		end
		expect(object:method(100)).to.equal(43)
	end
end
return {
	test = test,
}
-- CASE 100
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
				self.value = 42
			end
			function Example:make()
				local object = {
					value = 100,
					method = function()
						return self.value
					end,
				}
				return object
			end
		end
		expect(Example.new():make():method()).to.equal(42)
	end
end
return {
	test = test,
}
