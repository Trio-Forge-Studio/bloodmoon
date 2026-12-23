-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect(1 // 2).to.equal(0)
		expect(3 // 2).to.equal(1)
		expect(5 // 2).to.equal(2)
		local value = 10
		expect(value // 2).to.equal(5)
		expect(value // 3).to.equal(3)
		expect(value // 4).to.equal(2)
		local divisor = 2
		expect(value // (divisor + 1)).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 14
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 24
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 34
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 44
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 54
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 63
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 72
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 83
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 94
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 103
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 112
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 121
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 130
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 139
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 148
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 157
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 166
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 175
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 184
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 194
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 204
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 214
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 224
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 234
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 244
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 254
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 264
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 274
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- CASE 284
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = vector.create(1, 2, 3)
		local b = vector.create(4, 5, 6)
		local c = a + b
		expect(type(c) == "vector").to.equal(true)
		expect(c.x).to.equal(5)
		expect(c.y).to.equal(7)
		expect(c.z).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 294
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = vector.create(1, 2, 3)
		local b = vector.create(4, 5, 6)
		local c = a - b
		expect(type(c) == "vector").to.equal(true)
		expect(c.x).to.equal(-3)
		expect(c.y).to.equal(-3)
		expect(c.z).to.equal(-3)
	end
end
return {
	test = test,
}
-- CASE 304
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = vector.create(1, 2, 3)
		local b = vector.create(4, 5, 6)
		local c = a * b
		expect(type(c) == "vector").to.equal(true)
		expect(c.x).to.equal(4)
		expect(c.y).to.equal(10)
		expect(c.z).to.equal(18)
	end
end
return {
	test = test,
}
-- CASE 314
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = vector.create(1, 2, 3)
		local b = 2
		local c = a * b
		expect(type(c) == "vector").to.equal(true)
		expect(c.x).to.equal(2)
		expect(c.y).to.equal(4)
		expect(c.z).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 324
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = vector.create(4, 6, 8)
		local b = vector.create(2, 2, 2)
		local c = a / b
		expect(type(c) == "vector").to.equal(true)
		expect(c.x).to.equal(2)
		expect(c.y).to.equal(3)
		expect(c.z).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 334
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = vector.create(2, 4, 6)
		local b = 2
		local c = a / b
		expect(type(c) == "vector").to.equal(true)
		expect(c.x).to.equal(1)
		expect(c.y).to.equal(2)
		expect(c.z).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 344
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = vector.create(7, -7, 5)
		local b = vector.create(2, 2, 2)
		local c = a // b
		expect(type(c) == "vector").to.equal(true)
		expect(c.x).to.equal(3)
		expect(c.y).to.equal(-4)
		expect(c.z).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 354
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = vector.create(7, -7, 5)
		local b = 2
		local c = a // b
		expect(type(c) == "vector").to.equal(true)
		expect(c.x).to.equal(3)
		expect(c.y).to.equal(-4)
		expect(c.z).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 364
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
