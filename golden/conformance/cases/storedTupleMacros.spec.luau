-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local tuple = { 1, "one" }
		local values = {
			present = tuple,
		}
		local present = values.present
		local missing = values.missing
		expect(present).to.equal(tuple)
		expect(missing).to.equal(nil)
		local _result = values.present
		if _result ~= nil then
			_result = _result[2]
		end
		expect(_result).to.equal("one")
		local _result_1 = values.missing
		if _result_1 ~= nil then
			_result_1 = _result_1[2]
		end
		expect(_result_1).to.equal(nil)
		local readonlyValues = values
		expect(readonlyValues.present).to.equal(tuple)
		expect(readonlyValues.missing).to.equal(nil)
		local function checkOptional(map, expected)
			local _result_2 = map
			if _result_2 ~= nil then
				_result_2 = _result_2.present
			end
			local result = _result_2
			expect(result).to.equal(expected)
		end
		checkOptional(values, tuple)
		checkOptional(nil, nil)
	end
end
return {
	test = test,
}
-- CASE 23
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local tuple = { 2, "two" }
		local values = { tuple }
		local _arg0 = function()
			return true
		end
		-- ▼ ReadonlyArray.find ▼
		local _result
		for _i, _v in values do
			if _arg0(_v, _i - 1, values) == true then
				_result = _v
				break
			end
		end
		-- ▲ ReadonlyArray.find ▲
		expect(_result).to.equal(tuple)
		local _arg0_1 = function()
			return false
		end
		-- ▼ ReadonlyArray.find ▼
		local _result_1
		for _i, _v in values do
			if _arg0_1(_v, _i - 1, values) == true then
				_result_1 = _v
				break
			end
		end
		-- ▲ ReadonlyArray.find ▲
		expect(_result_1).to.equal(nil)
		-- ▼ Array.pop ▼
		local _length = #values
		local _result_2 = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		expect(_result_2).to.equal(tuple)
		-- ▼ Array.pop ▼
		local _length_1 = #values
		local _result_3 = values[_length_1]
		values[_length_1] = nil
		-- ▲ Array.pop ▲
		expect(_result_3).to.equal(nil)
		local _arg0_2 = function()
			return true
		end
		-- ▼ ReadonlyArray.find ▼
		local _result_4
		for _i, _v in values do
			if _arg0_2(_v, _i - 1, values) == true then
				_result_4 = _v
				break
			end
		end
		-- ▲ ReadonlyArray.find ▲
		expect(_result_4).to.equal(nil)
		table.insert(values, tuple)
		-- ▼ Array.unorderedRemove ▼
		local _length_2 = #values
		local _value = values[1]
		if _value ~= nil then
			values[1] = values[_length_2]
			values[_length_2] = nil
		end
		-- ▲ Array.unorderedRemove ▲
		expect(_value).to.equal(tuple)
		-- ▼ Array.unorderedRemove ▼
		local _length_3 = #values
		local _value_1 = values[1]
		if _value_1 ~= nil then
			values[1] = values[_length_3]
			values[_length_3] = nil
		end
		-- ▲ Array.unorderedRemove ▲
		expect(_value_1).to.equal(nil)
		expect(tuple == tuple).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 37
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local tuple = { 3, "three" }
		local values = { tuple, tuple, tuple, tuple }
		expect((table.remove(values, 1))).to.equal(tuple)
		expect((table.remove(values, 1))).to.equal(tuple)
		expect((table.remove(values, 1))[2]).to.equal("three")
		local _binding = (table.remove(values, 1))
		local first = _binding[1]
		local second = _binding[2]
		expect(first).to.equal(3)
		expect(second).to.equal("three")
		expect((table.remove(values, 1))).to.equal(nil)
		expect((table.remove(values, 1))).to.equal(nil)
		-- ▼ Array.push ▼
		table.insert(values, tuple)
		table.insert(values, tuple)
		-- ▲ Array.push ▲
		local assignedFirst = 0
		local assignedSecond = ""
		local _binding_1 = (table.remove(values, 1))
		assignedFirst = _binding_1[1]
		assignedSecond = _binding_1[2]
		expect(assignedFirst).to.equal(3)
		expect(assignedSecond).to.equal("three")
		local function take()
			return unpack((table.remove(values, 1)))
		end
		local returnedFirst, returnedSecond = take()
		expect(returnedFirst).to.equal(3)
		expect(returnedSecond).to.equal("three")
	end
end
return {
	test = test,
}
-- CASE 63
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local tuple = { 4, "four" }
		local values = {
			present = tuple,
		}
		local calls = 0
		local function index()
			calls += 1
			values.present = nil
			return 1
		end
		expect(values.present[index() + 1]).to.equal("four")
		expect(calls).to.equal(1)
		local array = { tuple, tuple }
		local i = 0
		local _exp = (table.remove(array, 1))
		local _original = i
		i += 1
		expect(_exp[_original + 1]).to.equal(4)
		local _exp_1 = (table.remove(array, 1))
		local _original_1 = i
		i += 1
		expect(_exp_1[_original_1 + 1]).to.equal("four")
		expect(#array).to.equal(0)
		expect(i).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 83
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local tuple = { 1, "one" }
		local values = { tuple }
		local function shift(array)
			local _result = array
			if _result ~= nil then
				table.remove(_result, 1)
			end
		end
		shift(nil)
		shift(values)
		expect(#values).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 95
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local tuple = { 1, "one" }
		local values = { tuple }
		local calls = 0
		local function index()
			calls += 1
			return 0
		end
		local function remove(array)
			local _result = array
			if _result ~= nil then
				table.remove(_result, index() + 1)
			end
		end
		remove(nil)
		expect(calls).to.equal(0)
		remove(values)
		expect(#values).to.equal(0)
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 114
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local tuple = { 1, "one" }
		local function check(array, expected)
			local _result = array
			if _result ~= nil then
				_result = (table.remove(_result, 1))
			end
			expect(_result).to.equal(expected)
			local _result_1 = array
			if _result_1 ~= nil then
				_result_1 = (table.remove(_result_1, 1))
			end
			expect(_result_1).to.equal(expected)
			local _result_2 = array
			if _result_2 ~= nil then
				_result_2 = (table.remove(_result_2, 1))
				if _result_2 ~= nil then
					_result_2 = _result_2[2]
				end
			end
			local _fn = expect(_result_2).to.equal
			local _result_3 = expected
			if _result_3 ~= nil then
				_result_3 = _result_3[2]
			end
			_fn(_result_3)
			local _result_4 = array
			if _result_4 ~= nil then
				_result_4 = (table.remove(_result_4, 1))
				if _result_4 ~= nil then
					_result_4 = _result_4[1]
				end
			end
			local _fn_1 = expect(_result_4).to.equal
			local _result_5 = expected
			if _result_5 ~= nil then
				_result_5 = _result_5[1]
			end
			_fn_1(_result_5)
		end
		check({ tuple, tuple, tuple, tuple }, tuple)
		check({}, nil)
		check(nil, nil)
	end
end
return {
	test = test,
}
-- CASE 128
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local result = { string.find("abc", "b") }
		expect(result[1]).to.equal(2)
		expect(result[2]).to.equal(2)
		local first, last = string.find("abc", "b")
		expect(first).to.equal(2)
		expect(last).to.equal(2)
		expect((select(2, string.find("abc", "b")))).to.equal(2)
		local i = 0
		-- prettier-ignore
		local _exp = { string.find("abc", "b") }
		local _original = i
		i += 1
		expect(_exp[_original + 1]).to.equal(2)
		expect(i).to.equal(1)
		local function find()
			return string.find("abc", "b")
		end
		local returnedFirst, returnedLast = find()
		expect(returnedFirst).to.equal(2)
		expect(returnedLast).to.equal(2)
	end
end
return {
	test = test,
}
