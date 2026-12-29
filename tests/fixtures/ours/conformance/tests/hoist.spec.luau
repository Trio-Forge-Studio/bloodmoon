-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
return function()
	it("should preserve uninitialized bindings captured by earlier closures", function()
		local value
		local read = function()
			return value
		end
		expect(read()).to.equal(nil)
		value = 42
		expect(read()).to.equal(42)
	end)
	it("should hoist declarations across default switch clauses", function()
		local function read(input)
			repeat
				local value
				if input == 1 then
					return function()
						return value
					end
				end
				value = 42
				return function()
					return value
				end
			until true
		end
		expect(read(0)()).to.equal(42)
		expect(read(1)()).to.equal(nil)
	end)
	it("should hoist async functions referenced by earlier closures", function()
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
	end)
	it("should hoist enums referenced by earlier closures", function()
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
	end)
	it("should hoist destructured bindings across switch cases", function()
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
	end)
	it("should support variable hoisting", function()
		local x
		local function test()
			expect(x).to.equal(1)
		end
		x = 1
		test()
	end)
	it("should hoist classes", function()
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
	end)
end
