-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function sum(values)
			local total = 0
			for _, value in values do
				total += value
			end
			return total
		end
		local function first(values)
			local _result = values
			if _result ~= nil then
				_result = _result[1]
			end
			return _result
		end
		local values = { 2, 3, 5 }
		expect(sum(values)).to.equal(10)
		expect(first(values)).to.equal(2)
		expect(first(nil)).to.equal(nil)
		local _array = {}
		local _length = #_array
		table.move(values, 1, #values, _length + 1, _array)
		expect(_array[3]).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 28
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function read(values, index)
			return values[index]
		end
		local values = {
			[0] = 2,
			[1] = 3,
			[2] = 5,
		}
		expect(read(values, 0)).to.equal(2)
		expect(read(values, 1)).to.equal(3)
		expect(read(values, 2)).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 39
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function loop(array)
			local i = 0
			-- prettier-ignore
			for _, value in array do
				local _fn = expect(value).to.equal
				local _original = i
				i += 1
				_fn(_original)
			end
		end
		loop({ 0, 1, 2, 3 })
	end
end
return {
	test = test,
}
-- CASE 48
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function wow(str)
			return str
		end
		local foo = wow
		expect(foo("foo")).to.equal("foo")
	end
end
return {
	test = test,
}
