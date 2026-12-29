-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local values = { 42, 99 }
		local large = 1e16
		local fraction = -0.13
		local _start = large - 1e16
		expect((table.find(values, 42, math.max(0, if _start <= -1 then #values + math.ceil(_start) else math.min(_start, #values)) + 1) or 0) - 1).to.equal(0)
		local _start_1 = fraction + 0.13
		expect((table.find(values, 42, math.max(0, if _start_1 <= -1 then #values + math.ceil(_start_1) else math.min(_start_1, #values)) + 1) or 0) - 1).to.equal(0)
		expect(values[fraction + 0.13 + 1]).to.equal(42)
	end
end
return {
	test = test,
}
