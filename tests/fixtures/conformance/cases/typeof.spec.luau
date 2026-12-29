-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local object = {
			method = function(self)
				calls += 1
			end,
		}
		expect(type(object.method) == "function").to.equal(true)
		expect(typeof(object.method)).to.equal("function")
		expect(calls).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 15
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect(typeof({})).to.equal("table")
		expect(typeof(nil)).to.equal("nil")
		expect(typeof(1)).to.equal("number")
		expect(typeof("foo")).to.equal("string")
		expect(typeof(true)).to.equal("boolean")
		expect(typeof({})).to.equal("table")
		expect(typeof(Vector2.new())).to.equal("Vector2")
	end
end
return {
	test = test,
}
-- CASE 25
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect(type({}) == "table").to.equal(true)
		expect(type(nil) == "nil").to.equal(true)
		expect(type(1) == "number").to.equal(true)
		expect(type("foo") == "string").to.equal(true)
		expect(type(true) == "boolean").to.equal(true)
		expect(type({}) == "table").to.equal(true)
		expect(typeof(Vector2.new()) == "Vector2").to.equal(true)
		-- make sure this doesn't produce invalid Lua
		local _ = type("Hello, world!") == "string"
		local _1 = type("Hello, world!") == "string"
		local _2 = not (type("Hello, world!") == "string")
		local _3 = not (type("Hello, world!") == "string")
		local lel = not (type("Hello, world!") == "string")
		if type("Hello, world!") == "string" then
		end
		local _4 = type("s") == "table"
	end
end
return {
	test = test,
}
