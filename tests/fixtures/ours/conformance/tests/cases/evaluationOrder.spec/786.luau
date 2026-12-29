-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local order = {}
		local arr = { 5, 6, 7 }
		local function getValue()
			table.insert(order, "value")
			return 6
		end
		local function getFrom()
			table.insert(order, "from")
			return 0
		end
		local _arg0 = getValue()
		local _arg1 = getFrom()
		expect((table.find(arr, _arg0, math.max(0, if _arg1 <= -1 then #arr + math.ceil(_arg1) else math.min(_arg1, #arr)) + 1) or 0) - 1).to.equal(1)
		expect(order[1]).to.equal("value")
		expect(order[2]).to.equal("from")
	end
end
return {
	test = test,
}
