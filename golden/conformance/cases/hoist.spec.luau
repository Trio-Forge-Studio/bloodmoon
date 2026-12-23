-- CASE 2
-- Compiled with roblox-ts v3.0.0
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
-- CASE 10
-- Compiled with roblox-ts v3.0.0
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
