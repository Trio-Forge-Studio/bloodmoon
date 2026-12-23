-- CASE 3
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		do
			expect(1 + 5).to.equal(6)
			expect(22 + 44).to.equal(66)
		end
	end
end
return {
	test = test,
}
-- CASE 8
-- Compiled with roblox-ts v3.0.0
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
-- CASE 13
-- Compiled with roblox-ts v3.0.0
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
-- CASE 18
-- Compiled with roblox-ts v3.0.0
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
-- CASE 23
-- Compiled with roblox-ts v3.0.0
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
-- CASE 28
-- Compiled with roblox-ts v3.0.0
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
-- CASE 35
-- Compiled with roblox-ts v3.0.0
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
-- CASE 43
-- Compiled with roblox-ts v3.0.0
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
-- CASE 51
-- Compiled with roblox-ts v3.0.0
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
-- CASE 59
-- Compiled with roblox-ts v3.0.0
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
-- CASE 69
-- Compiled with roblox-ts v3.0.0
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
-- CASE 76
-- Compiled with roblox-ts v3.0.0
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
-- CASE 83
-- Compiled with roblox-ts v3.0.0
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
-- CASE 90
-- Compiled with roblox-ts v3.0.0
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
-- CASE 97
-- Compiled with roblox-ts v3.0.0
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
-- CASE 104
-- Compiled with roblox-ts v3.0.0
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
