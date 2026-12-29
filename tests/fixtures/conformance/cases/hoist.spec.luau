-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value
		local read = function()
			return value
		end
		expect(read()).to.equal(nil)
		value = 42
		expect(read()).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 10
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function read(input)
			repeat
				if input == 1 then
					return function()
						return value
					end
				end
				local value = 42
				return function()
					return value
				end
			until true
		end
		expect(read(0)()).to.equal(42)
		expect(read(1)()).to.equal(nil)
	end
end
return {
	test = test,
}
-- CASE 24
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local value
		local function read()
			return value()
		end
		value = TS.async(function()
			return 42
		end)
		local success, result = read():await()
		expect(success).to.equal(true)
		expect(result).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 37
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local Choice
		local function read()
			return Choice.First
		end
		local function initialValue()
			return 42
		end
		do
			local _inverse = {}
			Choice = setmetatable({}, {
				__index = _inverse,
			})
			local _value = initialValue()
			Choice.First = _value
			_inverse[_value] = "First"
		end
		expect(read()).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 51
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local results = {}
		local function run(value)
			repeat
				local _fallthrough = false
				local first, second
				if value == 0 then
					local _binding = { 1, 2 }
					first = _binding[1]
					second = _binding[2]
					table.insert(results, first)
					_fallthrough = true
				end
				if _fallthrough or value == 1 then
					local read = function()
						-- ▼ Array.push ▼
						table.insert(results, first)
						table.insert(results, second)
						-- ▲ Array.push ▲
						return #results
					end
					read()
					break
				end
			until true
		end
		run(0)
		expect(table.concat(results, ",")).to.equal("1,1,2")
	end
end
return {
	test = test,
}
-- CASE 69
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local x
		local function test()
			expect(x).to.equal(1)
		end
		x = 1
		test()
	end
end
return {
	test = test,
}
-- CASE 77
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local Foo
		local function test()
			local foo = Foo.new()
			expect(foo:bar()).to.equal("baz")
		end
		do
			Foo = setmetatable({}, {
				__tostring = function()
					return "Foo"
				end,
			})
			Foo.__index = Foo
			function Foo.new(...)
				local self = setmetatable({}, Foo)
				return self:constructor(...) or self
			end
			function Foo:constructor()
			end
			function Foo:bar()
				return "baz"
			end
		end
		test()
	end
end
return {
	test = test,
}
