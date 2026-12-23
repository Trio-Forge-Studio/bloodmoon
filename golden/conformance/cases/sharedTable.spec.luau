-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local sharedTable = SharedTable.new()
		sharedTable.a = 1
		sharedTable.b = 2
		sharedTable.c = 3
		local expected = {
			a = 1,
			b = 2,
			c = 3,
		}
		for key, value in sharedTable do
			expect(value).to.equal(expected[key])
			-- ▼ Map.delete ▼
			local _valueExisted = expected[key] ~= nil
			expected[key] = nil
			-- ▲ Map.delete ▲
			expect(_valueExisted).to.equal(true)
		end
	end
end
return {
	test = test,
}
-- CASE 20
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local sharedTable = SharedTable.new()
		sharedTable.a = 1
		sharedTable.b = 2
		sharedTable.c = 3
		local a = sharedTable.a
		local b = sharedTable.b
		local c = sharedTable.c
		expect(a).to.equal(1)
		expect(b).to.equal(2)
		expect(c).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 32
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local sharedTable = SharedTable.new()
		sharedTable.a = 1
		sharedTable.b = 2
		sharedTable.c = 3
		local expected = {
			a = 1,
			b = 2,
			c = 3,
		}
		local _array = {}
		local _length = #_array
		for _k, _v in sharedTable do
			_length += 1
			_array[_length] = { _k, _v }
		end
		local result = _array
		expect(expected[result[1][1]]).to.equal(result[1][2])
		local _arg0 = result[1][1]
		-- ▼ Map.delete ▼
		local _valueExisted = expected[_arg0] ~= nil
		expected[_arg0] = nil
		-- ▲ Map.delete ▲
		expect(_valueExisted).to.equal(true)
		expect(expected[result[2][1]]).to.equal(result[2][2])
		local _arg0_1 = result[2][1]
		-- ▼ Map.delete ▼
		local _valueExisted_1 = expected[_arg0_1] ~= nil
		expected[_arg0_1] = nil
		-- ▲ Map.delete ▲
		expect(_valueExisted_1).to.equal(true)
		expect(expected[result[3][1]]).to.equal(result[3][2])
		local _arg0_2 = result[3][1]
		-- ▼ Map.delete ▼
		local _valueExisted_2 = expected[_arg0_2] ~= nil
		expected[_arg0_2] = nil
		-- ▲ Map.delete ▲
		expect(_valueExisted_2).to.equal(true)
	end
end
return {
	test = test,
}
