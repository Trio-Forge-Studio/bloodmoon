-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local values = { 10, 20 }
		local calls = 0
		local function key()
			local _original = calls
			calls += 1
			return _original
		end
		values[key() + 1] += values[2]
		expect(calls).to.equal(1)
		expect(values[1]).to.equal(30)
		expect(values[2]).to.equal(20)
	end
end
return {
	test = test,
}
-- CASE 16
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local first = {
			n = 2,
		}
		local second = {
			n = 3,
		}
		local calls = 0
		local function target()
			calls += 1
			return if calls == 1 then first else second
		end
		local function change()
			first.n = 100
			return 5
		end
		target().n *= change()
		expect(calls).to.equal(1)
		expect(first.n).to.equal(10)
		expect(second.n).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 35
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local values = { 10, 20 }
		local trace = ""
		local function target()
			trace ..= "t"
			return values
		end
		local function key()
			trace ..= "k"
			return 0
		end
		local _exp = target()
		local _index = key() + 1
		local _readable = _exp[_index]
		values[1] = 5
		_exp[_index] = _readable + values[1]
		expect(trace).to.equal("tk")
		expect(values[1]).to.equal(15)
	end
end
return {
	test = test,
}
-- CASE 53
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local original = {
			n = 2,
		}
		local current = original
		local function change()
			current = {
				n = 100,
			}
			return 3
		end
		local _exp = current
		_exp.n += change()
		expect(original.n).to.equal(5)
		expect(current.n).to.equal(100)
	end
end
return {
	test = test,
}
-- CASE 67
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local original = { 10, 20 }
		local current = original
		local trace = ""
		local function key()
			trace ..= "k"
			return 0
		end
		local function change()
			trace ..= "r"
			current[1] = 100
			current = { 50 }
			return 3
		end
		local _exp = current
		local _index = key() + 1
		local _result = _exp[_index] + change()
		_exp[_index] = _result
		local result = _result
		expect(trace).to.equal("kr")
		expect(result).to.equal(13)
		expect(original[1]).to.equal(13)
		expect(current[1]).to.equal(50)
	end
end
return {
	test = test,
}
-- CASE 90
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local key = "a"
		local target = {}
		setmetatable(target, {
			__index = function()
				key = "b"
				return 2
			end,
		})
		local _index = key
		target[_index] += 3
		expect(key).to.equal("b")
		expect(target.a).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 106
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local reads = 0
		local written
		local target = {}
		setmetatable(target, {
			__index = function()
				reads += 1
				return 10
			end,
			__newindex = function(_, index, value)
				written = value
			end,
		})
		local _result = target[1] + 5
		target[1] = _result
		local result = _result
		expect(reads).to.equal(1)
		expect(written).to.equal(15)
		expect(result).to.equal(15)
		local _result_1 = bit32.band(target[1], 3)
		target[1] = _result_1
		local masked = _result_1
		expect(reads).to.equal(2)
		expect(written).to.equal(2)
		expect(masked).to.equal(2)
	end
end
return {
	test = test,
}
