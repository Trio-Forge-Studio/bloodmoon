-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			expect(1 + 5).to.equal(6)
			expect(22 + 44).to.equal(66)
			local a = 1
			local b = 1
			expect(a + b).to.equal(2)
		end
	end
end
return {
	test = test,
}
-- CASE 12
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			expect(10 - 3).to.equal(7)
			expect(20 - 37).to.equal(-17)
		end
	end
end
return {
	test = test,
}
-- CASE 17
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			expect(5 * 7).to.equal(35)
			expect(8 * 12).to.equal(96)
		end
	end
end
return {
	test = test,
}
-- CASE 22
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			expect(6 / 3).to.equal(2)
			expect(22 / 44).to.equal(0.5)
		end
	end
end
return {
	test = test,
}
-- CASE 27
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			expect(5 % 2).to.equal(1)
			expect(100 % 17).to.equal(15)
		end
	end
end
return {
	test = test,
}
-- CASE 32
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			expect(2 ^ 3).to.equal(8)
			expect(4 ^ 5).to.equal(1024)
		end
	end
end
return {
	test = test,
}
-- CASE 39
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			local x = 10
			x += 1
			expect(x).to.equal(11)
			local _original = x
			x += 1
			expect(_original).to.equal(11)
			expect(x).to.equal(12)
		end
	end
end
return {
	test = test,
}
-- CASE 47
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			local x = 10
			x += 1
			expect(x).to.equal(11)
			x += 1
			expect(x).to.equal(12)
			expect(x).to.equal(12)
		end
	end
end
return {
	test = test,
}
-- CASE 55
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			local x = 10
			x -= 1
			expect(x).to.equal(9)
			local _original = x
			x -= 1
			expect(_original).to.equal(9)
			expect(x).to.equal(8)
		end
	end
end
return {
	test = test,
}
-- CASE 63
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			local x = 10
			x -= 1
			expect(x).to.equal(9)
			x -= 1
			expect(x).to.equal(8)
			expect(x).to.equal(8)
		end
	end
end
return {
	test = test,
}
-- CASE 73
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			local x = 10
			x += 2
			expect(x).to.equal(12)
			x += 5
			expect(x).to.equal(17)
		end
	end
end
return {
	test = test,
}
-- CASE 80
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			local x = 10
			x -= 2
			expect(x).to.equal(8)
			x -= 5
			expect(x).to.equal(3)
		end
	end
end
return {
	test = test,
}
-- CASE 87
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			local x = 10
			x *= 2
			expect(x).to.equal(20)
			x *= 5
			expect(x).to.equal(100)
		end
	end
end
return {
	test = test,
}
-- CASE 94
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			local x = 10
			x /= 2
			expect(x).to.equal(5)
			x /= 5
			expect(x).to.equal(1)
		end
	end
end
return {
	test = test,
}
-- CASE 101
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			local x = 10
			x %= 2
			expect(x).to.equal(0)
			x %= 5
			expect(x).to.equal(0)
		end
	end
end
return {
	test = test,
}
-- CASE 108
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		do
			local x = 10
			x ^= 2
			expect(x).to.equal(100)
			x ^= 5
			expect(x).to.equal(100e8)
		end
	end
end
return {
	test = test,
}
