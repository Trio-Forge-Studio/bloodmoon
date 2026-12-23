-- CASE 2
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		expect(1).to.equal(1)
		expect(6).to.equal(6)
		expect(0xf00d).to.equal(61453)
		expect(0b1010).to.equal(10)
		expect(484).to.equal(484)
		-- issue #213
		expect(0.0000000000001).never.to.equal(1)
		expect(100000000000000).never.to.equal(1)
		-- We should compare numbers, not strings
		expect(tonumber(tostring(0.0000000000001))).to.equal(tonumber("1e-13"))
		expect(tonumber(tostring(100000000000000))).to.equal(tonumber("1e+14"))
		expect(1_0_0_0_0).to.equal(10000)
	end
end
return {
	test = test,
}
-- CASE 18
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		expect(1 + 1).to.equal(2)
		local a = 1
		local b = 1
		expect(a + b).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 26
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		expect("foo").to.equal("foo")
		expect("foo").to.equal("foo")
		expect(`foo`).to.equal("foo")
		expect(#"foo").to.equal(3)
		expect(#"foo").to.equal(3)
		expect(#`foo`).to.equal(3)
		expect('\"').to.equal('\"')
		expect(`\"`).to.equal('\"')
		expect('\"').to.equal('\"')
		expect(`"`).to.equal('\"')
		expect('"').to.equal('\"')
	end
end
return {
	test = test,
}
-- CASE 40
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		expect("a" .. "b").to.equal("ab")
		local a = "a"
		local b = "b"
		expect(a .. b).to.equal("ab")
	end
end
return {
	test = test,
}
-- CASE 47
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = "2"
		local b = 1
		expect(a .. tostring(b)).to.equal("21")
		expect(tostring(b) .. a).to.equal("12")
	end
end
return {
	test = test,
}
-- CASE 54
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = (function()
			return false
		end)()
		local b = (function()
			return true
		end)()
		expect(a == a).to.equal(true)
		expect(a == b).to.equal(false)
		expect(b == b).to.equal(true)
		expect(b == a).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 63
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = (function()
			return false
		end)()
		local b = (function()
			return true
		end)()
		expect(a ~= a).to.equal(false)
		expect(a ~= b).to.equal(true)
		expect(b ~= b).to.equal(false)
		expect(b ~= a).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 72
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = false
		local b = true
		expect(a and a).to.equal(false)
		expect(a and b).to.equal(false)
		expect(b and b).to.equal(true)
		expect(b and a).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 81
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = false
		local b = true
		expect(a or a).to.equal(false)
		expect(a or b).to.equal(true)
		expect(b or b).to.equal(true)
		expect(b or a).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 90
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local foo = {
			a = 1,
		}
		expect(foo.a ~= nil).to.equal(true)
		expect(foo.b ~= nil).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 98
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		expect(1 < 2).to.equal(true)
		expect(2 < 1).to.equal(false)
		expect(2 < 2).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 104
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		expect(1 > 2).to.equal(false)
		expect(2 > 1).to.equal(true)
		expect(2 > 2).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 110
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		expect(1 <= 2).to.equal(true)
		expect(2 <= 1).to.equal(false)
		expect(2 <= 2).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 116
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		expect(1 >= 2).to.equal(false)
		expect(2 >= 1).to.equal(true)
		expect(2 >= 2).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 122
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		expect(not false).to.equal(true)
		expect(not true).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 127
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local obj = {
			x = 0,
		}
		expect(obj.x).to.equal(0)
		obj.x += 1
		expect(obj.x).to.equal(1)
		obj.x -= 1
		expect(obj.x).to.equal(0)
		local _original = obj.x
		obj.x += 1
		expect(_original).to.equal(0)
		expect(obj.x).to.equal(1)
		local _original_1 = obj.x
		obj.x -= 1
		expect(_original_1).to.equal(1)
		expect(obj.x).to.equal(0)
	end
end
return {
	test = test,
}
