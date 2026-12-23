-- CASE 2
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		expect(1 // 2).to.equal(0)
		expect(3 // 2).to.equal(1)
		expect(5 // 2).to.equal(2)
		local value = 10
		expect(value // 2).to.equal(5)
		expect(value // 3).to.equal(3)
		expect(value // 4).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 12
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = CFrame.new(3, 7, 9)
		local b = CFrame.new(1, 2, 3)
		local c = a * b
		expect(typeof(c) == "CFrame").to.equal(true)
		expect(c.X).to.equal(4)
		expect(c.Y).to.equal(9)
		expect(c.Z).to.equal(12)
	end
end
return {
	test = test,
}
-- CASE 22
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = CFrame.new(3, 7, 9)
		local b = Vector3.new(1, 2, 3)
		local c = a * b
		expect(typeof(c) == "Vector3").to.equal(true)
		expect(c.X).to.equal(4)
		expect(c.Y).to.equal(9)
		expect(c.Z).to.equal(12)
	end
end
return {
	test = test,
}
-- CASE 32
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = CFrame.new(3, 7, 9)
		local b = Vector3.new(1, 2, 3)
		local c = a + b
		expect(typeof(c) == "CFrame").to.equal(true)
		expect(c.X).to.equal(4)
		expect(c.Y).to.equal(9)
		expect(c.Z).to.equal(12)
	end
end
return {
	test = test,
}
-- CASE 42
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = CFrame.new(3, 7, 9)
		local b = Vector3.new(1, 2, 3)
		local c = a - b
		expect(typeof(c) == "CFrame").to.equal(true)
		expect(c.X).to.equal(2)
		expect(c.Y).to.equal(5)
		expect(c.Z).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 52
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = UDim.new(1, 2)
		local b = UDim.new(3, 4)
		local c = a + b
		expect(typeof(c) == "UDim").to.equal(true)
		expect(c.Scale).to.equal(4)
		expect(c.Offset).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 61
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = UDim.new(1, 2)
		local b = UDim.new(3, 4)
		local c = a - b
		expect(typeof(c) == "UDim").to.equal(true)
		expect(c.Scale).to.equal(-2)
		expect(c.Offset).to.equal(-2)
	end
end
return {
	test = test,
}
-- CASE 70
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = UDim2.new(1, 2, 3, 4)
		local b = UDim2.new(1, 1, 1, 1)
		local c = a + b
		expect(typeof(c) == "UDim2").to.equal(true)
		expect(c.X.Scale).to.equal(2)
		expect(c.X.Offset).to.equal(3)
		expect(c.Y.Scale).to.equal(4)
		expect(c.Y.Offset).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 81
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = UDim2.new(1, 2, 3, 4)
		local b = UDim2.new(1, 1, 1, 1)
		local c = a - b
		expect(typeof(c) == "UDim2").to.equal(true)
		expect(c.X.Scale).to.equal(0)
		expect(c.X.Offset).to.equal(1)
		expect(c.Y.Scale).to.equal(2)
		expect(c.Y.Offset).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 92
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector2.new(1, 2)
		local b = Vector2.new(3, 4)
		local c = a + b
		expect(typeof(c) == "Vector2").to.equal(true)
		expect(c.X).to.equal(4)
		expect(c.Y).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 101
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector2.new(1, 2)
		local b = Vector2.new(3, 4)
		local c = a - b
		expect(typeof(c) == "Vector2").to.equal(true)
		expect(c.X).to.equal(-2)
		expect(c.Y).to.equal(-2)
	end
end
return {
	test = test,
}
-- CASE 110
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector2.new(1, 2)
		local b = Vector2.new(3, 4)
		local c = a * b
		expect(typeof(c) == "Vector2").to.equal(true)
		expect(c.X).to.equal(3)
		expect(c.Y).to.equal(8)
	end
end
return {
	test = test,
}
-- CASE 119
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector2.new(1, 2)
		local b = 2
		local c = a * b
		expect(typeof(c) == "Vector2").to.equal(true)
		expect(c.X).to.equal(2)
		expect(c.Y).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 128
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector2.new(8, 4)
		local b = Vector2.new(2, 2)
		local c = a / b
		expect(typeof(c) == "Vector2").to.equal(true)
		expect(c.X).to.equal(4)
		expect(c.Y).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 137
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector2.new(8, 4)
		local b = 2
		local c = a / b
		expect(typeof(c) == "Vector2").to.equal(true)
		expect(c.X).to.equal(4)
		expect(c.Y).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 146
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector2int16.new(1, 2)
		local b = Vector2int16.new(3, 4)
		local c = a + b
		expect(typeof(c) == "Vector2int16").to.equal(true)
		expect(c.X).to.equal(4)
		expect(c.Y).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 155
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector2int16.new(3, 4)
		local b = Vector2int16.new(1, 4)
		local c = a - b
		expect(typeof(c) == "Vector2int16").to.equal(true)
		expect(c.X).to.equal(2)
		expect(c.Y).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 164
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector2int16.new(1, 2)
		local b = Vector2int16.new(3, 4)
		local c = a * b
		expect(typeof(c) == "Vector2int16").to.equal(true)
		expect(c.X).to.equal(3)
		expect(c.Y).to.equal(8)
	end
end
return {
	test = test,
}
-- CASE 173
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector2int16.new(2, 4)
		local b = Vector2int16.new(2, 2)
		local c = a / b
		expect(typeof(c) == "Vector2int16").to.equal(true)
		expect(c.X).to.equal(1)
		expect(c.Y).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 182
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector3.new(1, 2, 3)
		local b = Vector3.new(4, 5, 6)
		local c = a + b
		expect(typeof(c) == "Vector3").to.equal(true)
		expect(c.X).to.equal(5)
		expect(c.Y).to.equal(7)
		expect(c.Z).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 192
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector3.new(1, 2, 3)
		local b = Vector3.new(0, 1, 0)
		local c = a - b
		expect(typeof(c) == "Vector3").to.equal(true)
		expect(c.X).to.equal(1)
		expect(c.Y).to.equal(1)
		expect(c.Z).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 202
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector3.new(1, 2, 3)
		local b = Vector3.new(4, 5, 6)
		local c = a * b
		expect(typeof(c) == "Vector3").to.equal(true)
		expect(c.X).to.equal(4)
		expect(c.Y).to.equal(10)
		expect(c.Z).to.equal(18)
	end
end
return {
	test = test,
}
-- CASE 212
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector3.new(1, 2, 3)
		local b = 2
		local c = a * b
		expect(typeof(c) == "Vector3").to.equal(true)
		expect(c.X).to.equal(2)
		expect(c.Y).to.equal(4)
		expect(c.Z).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 222
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector3.new(4, 6, 8)
		local b = Vector3.new(2, 2, 2)
		local c = a / b
		expect(typeof(c) == "Vector3").to.equal(true)
		expect(c.X).to.equal(2)
		expect(c.Y).to.equal(3)
		expect(c.Z).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 232
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector3.new(2, 4, 6)
		local b = 2
		local c = a / b
		expect(typeof(c) == "Vector3").to.equal(true)
		expect(c.X).to.equal(1)
		expect(c.Y).to.equal(2)
		expect(c.Z).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 242
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector3int16.new(1, 2, 3)
		local b = Vector3int16.new(4, 5, 6)
		local c = a + b
		expect(typeof(c) == "Vector3int16").to.equal(true)
		expect(c.X).to.equal(5)
		expect(c.Y).to.equal(7)
		expect(c.Z).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 252
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector3int16.new(1, 2, 3)
		local b = Vector3int16.new(4, 5, 6)
		local c = a - b
		expect(typeof(c) == "Vector3int16").to.equal(true)
		expect(c.X).to.equal(-3)
		expect(c.Y).to.equal(-3)
		expect(c.Z).to.equal(-3)
	end
end
return {
	test = test,
}
-- CASE 262
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector3int16.new(1, 2, 3)
		local b = Vector3int16.new(4, 5, 6)
		local c = a * b
		expect(typeof(c) == "Vector3int16").to.equal(true)
		expect(c.X).to.equal(4)
		expect(c.Y).to.equal(10)
		expect(c.Z).to.equal(18)
	end
end
return {
	test = test,
}
-- CASE 272
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector3int16.new(2, 4, 6)
		local b = Vector3int16.new(2, 2, 2)
		local c = a / b
		expect(typeof(c) == "Vector3int16").to.equal(true)
		expect(c.X).to.equal(1)
		expect(c.Y).to.equal(2)
		expect(c.Z).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 282
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local a = Vector2.new(1, 2) * (1 + 3)
		expect(a.X).to.equal(4)
		expect(a.Y).to.equal(8)
	end
end
return {
	test = test,
}
