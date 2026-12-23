-- CASE 2
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local x
		if x == nil then
			x = true
		end
		expect(x).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 8
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local x = false
		local _condition = x
		if not x then
			_condition = true
		end
		x = _condition
		expect(x).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 14
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local x = true
		local _condition = x
		if x then
			_condition = false
		end
		x = _condition
		expect(x).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 20
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local x
		if x == nil then
			x = true
		end
		expect(x).to.equal(true)
		expect(x).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 26
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local x = false
		local _condition = x
		if not x then
			_condition = true
		end
		x = _condition
		expect(x).to.equal(true)
		expect(x).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 32
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local x = true
		local _condition = x
		if x then
			_condition = false
		end
		x = _condition
		expect(x).to.equal(false)
		expect(x).to.equal(false)
	end
end
return {
	test = test,
}
