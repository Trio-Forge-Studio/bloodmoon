-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = 0b101
		local b = 0b110
		expect(bit32.bor(a, b)).to.equal(0b111)
		expect(bit32.band(a, b)).to.equal(0b100)
		expect(bit32.bxor(a, b)).to.equal(0b011)
		expect(bit32.lshift(a, 1)).to.equal(0b1010)
		expect(bit32.arshift(a, 1)).to.equal(0b10)
		expect(bit32.rshift(a, 1)).to.equal(0b10)
		expect(bit32.bor(a, 0)).to.equal(0b101)
		expect(bit32.bnot(a)).to.equal(4294967290)
		expect(bit32.bnot(b)).to.equal(4294967289)
	end
end
return {
	test = test,
}
-- CASE 16
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = 0b101
		a = bit32.bor(a, 0b110)
		expect(a).to.equal(0b111)
		local b = 0b101
		b = bit32.band(b, 0b110)
		expect(b).to.equal(0b100)
		local c = 0b101
		c = bit32.bxor(c, 0b110)
		expect(c).to.equal(0b011)
		local d = 0b101
		d = bit32.lshift(d, 1)
		expect(d).to.equal(0b1010)
		local e = 0b101
		e = bit32.arshift(e, 1)
		expect(e).to.equal(0b10)
		local f = -1
		f = bit32.rshift(f, 0)
		expect(f).to.equal(math.pow(2, 32) - 1)
	end
end
return {
	test = test,
}
-- CASE 42
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = 0b101
		a = bit32.bor(a, 0b110)
		expect(a).to.equal(0b111)
		local b = 0b101
		b = bit32.band(b, 0b110)
		expect(b).to.equal(0b100)
		local c = 0b101
		c = bit32.bxor(c, 0b110)
		expect(c).to.equal(0b011)
		local d = 0b101
		d = bit32.lshift(d, 1)
		expect(d).to.equal(0b1010)
		local e = 0b101
		e = bit32.arshift(e, 1)
		expect(e).to.equal(0b10)
		local f = -1
		f = bit32.rshift(f, 0)
		expect(f).to.equal(math.pow(2, 32) - 1)
	end
end
return {
	test = test,
}
-- CASE 62
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local x = -5
		x = bit32.arshift(x, 1)
		expect(x).to.equal(4294967293)
	end
end
return {
	test = test,
}
-- CASE 68
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = 0b101
		local b = 0b100
		local c = 0b011
		local d = 0b010
		local e = 0b001
		expect(bit32.band(a, b, c, d, e)).to.equal(0b000)
		expect(bit32.bor(a, b, c, d, e)).to.equal(0b111)
		expect(bit32.bor(bit32.band(a, b), 0b001)).to.equal(0b101)
		expect(bit32.bxor(a, b, c, d, e)).to.equal(0b001)
		expect(bit32.bxor(a, b, c)).to.equal(0b010)
		expect(bit32.bor(bit32.band(a, b), c, bit32.bxor(d, e))).to.equal(0b111)
		expect(bit32.bor(bit32.band(a, b), bit32.band(c, d + 0b110, e))).to.equal(0b100)
		expect(bit32.bor(bit32.band(a, b), bit32.band(c, (0b110 + 0b110) + d, e))).to.equal(0b100)
		expect(bit32.bxor(bit32.band(a, b + (bit32.bor(0b101, 0b110)), c), d * e)).to.equal(0b011)
		expect(bit32.bor(bit32.band(bit32.bnot(a), b), bit32.bxor(c + bit32.bnot(d), e))).to.equal(0b001)
		expect(bit32.bor(bit32.band(bit32.bnot(a), b), bit32.bxor(c + d, e))).to.equal(0b100)
	end
end
return {
	test = test,
}
