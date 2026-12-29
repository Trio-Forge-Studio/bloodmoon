-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local separator = ","
		local result = {
			value = "",
		}
		local function target()
			separator = ";"
			return result
		end
		local _binding = table.concat({ "a", "b" }, separator)
		target().value = _binding
		expect(result.value).to.equal("a,b")
	end
end
return {
	test = test,
}
-- CASE 17
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local events = {}
		local result = {
			first = "",
			second = "",
		}
		local function value(name)
			table.insert(events, name)
			return name
		end
		local function target()
			table.insert(events, "target")
			return result
		end
		local _binding = value("first")
		local _binding_1 = value("second")
		target().first = _binding
		target().second = _binding_1
		expect(table.concat(events, ",")).to.equal("first,second,target,target")
		expect(result.first).to.equal("first")
		expect(result.second).to.equal("second")
	end
end
return {
	test = test,
}
-- CASE 36
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 1
		local result = {
			first = 0,
			second = 0,
		}
		local function nextValue()
			value = 2
			return value
		end
		local function target()
			value = 3
			return result
		end
		local _binding = value
		local _binding_1 = nextValue()
		target().first = _binding
		target().second = _binding_1
		expect(result.first).to.equal(1)
		expect(result.second).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 54
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local events = {}
		local result = { 0, 0 }
		local function values()
			table.insert(events, "values")
			return 10, 20, 30
		end
		local function index()
			table.insert(events, "index")
			return 0
		end
		local _binding, _, _binding_1 = values()
		result[index() + 1], result[2] = _binding, _binding_1
		expect(table.concat(events, ",")).to.equal("values,index")
		expect(result[1]).to.equal(10)
		expect(result[2]).to.equal(30)
	end
end
return {
	test = test,
}
-- CASE 73
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local events = {}
		local result = {
			first = 0,
			second = 0,
		}
		local function values()
			table.insert(events, "values")
			return 10, 20
		end
		local function target()
			table.insert(events, "target")
			return result
		end
		local _binding, _binding_1 = values()
		target().first = _binding
		target().second = _binding_1
		expect(result.first).to.equal(10)
		expect(result.second).to.equal(20)
		expect(table.concat(events, ",")).to.equal("values,target,target")
	end
end
return {
	test = test,
}
-- CASE 92
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local events = {}
		local result = {
			first = 0,
			third = 0,
		}
		local function values()
			table.insert(events, "values")
			return 10, nil, 30, nil
		end
		local function target()
			table.insert(events, "target")
			return result
		end
		local function fallback()
			table.insert(events, "default")
			return 40
		end
		local last
		local _binding, _, _binding_1, _binding_2 = values()
		target().first = _binding
		target().third = _binding_1
		if _binding_2 == nil then
			_binding_2 = fallback()
		end
		last = _binding_2
		expect(result.first).to.equal(10)
		expect(result.third).to.equal(30)
		expect(last).to.equal(40)
		expect(table.concat(events, ",")).to.equal("values,target,target,default")
	end
end
return {
	test = test,
}
-- CASE 119
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local events = {}
		local result = {
			first = 0,
			second = 0,
			third = 0,
		}
		local function values()
			table.insert(events, "values")
			return 10, 20, 30, 40
		end
		local function target()
			table.insert(events, "target")
			return result
		end
		local _binding, _binding_1, _binding_2 = values()
		target().first = _binding
		target().second = _binding_1
		target().third = _binding_2
		expect(result.first).to.equal(10)
		expect(result.second).to.equal(20)
		expect(result.third).to.equal(30)
		expect(table.concat(events, ",")).to.equal("values,target,target,target")
	end
end
return {
	test = test,
}
-- CASE 139
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local events = {}
		local result = {
			value = 0,
		}
		local function value(index)
			table.insert(events, `value{index}`)
			return index
		end
		local function target()
			table.insert(events, "target")
			return result
		end
		local _binding = value(1)
		value(2)
		value(3)
		target().value = _binding
		expect(result.value).to.equal(1)
		expect(table.concat(events, ",")).to.equal("value1,value2,value3,target")
	end
end
return {
	test = test,
}
-- CASE 157
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local result = {
			value = 0,
		}
		local function value()
			error("source failed")
		end
		local function target()
			calls += 1
			return result
		end
		local success = pcall(function()
			local _binding = value()
			target().value = _binding
		end)
		expect(success).to.equal(false)
		expect(calls).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 176
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect(5).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 180
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 0
		local function observe(found, assigned)
			return found ~= false and assigned > 0
		end
		local badIndex = 0 / 0
		local includesSuccess = pcall(function()
			local _exp = table.find({ 1 }, 1, badIndex + 1) ~= nil
			value = 1
			return observe(_exp, value)
		end)
		expect(includesSuccess).to.equal(false)
		expect(value).to.equal(0)
		local indexOfSuccess = pcall(function()
			local _exp = (table.find({ 1 }, 1, badIndex + 1) or 0) - 1
			value = 1
			return observe(_exp, value)
		end)
		expect(indexOfSuccess).to.equal(false)
		expect(value).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 195
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function values()
			return 1, 2
		end
		local value = 0
		local function observe(selected, assigned)
			return selected + assigned
		end
		local badIndex = 0 / 0
		local success = pcall(function()
			local _exp = (select(badIndex, values()))
			value = 1
			return observe(_exp, value)
		end)
		expect(success).to.equal(false)
		expect(value).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 209
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 0
		local function setValue()
			value = 1
			return 0
		end
		local badKey = 0 / 0
		local map = {}
		local function observe(first, object)
			return first + object[1]
		end
		local success = pcall(function()
			local _exp = setValue()
			local _object = {}
			local _left = badKey
			-- ▼ ReadonlyMap.size ▼
			local _size = 0
			for _ in map do
				_size += 1
			end
			-- ▲ ReadonlyMap.size ▲
			_object[_left] = _size
			return observe(_exp, _object)
		end)
		expect(success).to.equal(false)
		expect(value).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 225
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 0
		local function observe(range, assigned)
			return range.Min + assigned
		end
		local success = pcall(function()
			local _exp = NumberRange.new(nil)
			value = 1
			return observe(_exp, value)
		end)
		expect(success).to.equal(false)
		expect(value).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 235
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 0
		local function observe(frame, assigned)
			return frame.X + assigned
		end
		local frame = CFrame.new()
		local success = pcall(function()
			local _exp = frame:ToObjectSpace(nil)
			value = 1
			return observe(_exp, value)
		end)
		expect(success).to.equal(false)
		expect(value).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 246
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 0
		local function observe(color, assigned)
			return color.R > 0 and assigned > 0
		end
		local success = pcall(function()
			local _exp = Color3.fromHex("not-a-color")
			value = 1
			return observe(_exp, value)
		end)
		expect(success).to.equal(false)
		expect(value).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 256
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local Box
		do
			Box = setmetatable({}, {
				__tostring = function()
					return "Box"
				end,
			})
			Box.__index = Box
			function Box.new(...)
				local self = setmetatable({}, Box)
				return self:constructor(...) or self
			end
			function Box:constructor(n)
				self.n = n
			end
			function Box:get(x)
				return self.n + x
			end
		end
		local box = Box.new(1)
		local function change()
			box = Box.new(20)
			return 2
		end
		local _self = box
		expect(_self:get(change())).to.equal(3)
		expect(box.n).to.equal(20)
	end
end
return {
	test = test,
}
-- CASE 273
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local obj = {
			f = function()
				return 1
			end,
		}
		local function key()
			obj = {
				f = function()
					return 2
				end,
			}
			return "f"
		end
		local _exp = obj
		local _result = _exp[key()]
		if _result ~= nil then
			_result = _result()
		end
		expect(_result).to.equal(1)
		expect(obj.f()).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 284
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local function read(obj)
			local _result = obj
			if _result ~= nil then
				local _original = calls
				calls += 1
				_result = _result.f
				if _result ~= nil then
					_result = _result()
				end
			end
			return _result
		end
		expect(read()).to.equal(nil)
		expect(calls).to.equal(0)
		expect(read({
			f = function()
				return 1
			end,
		})).to.equal(1)
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 296
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local x = 7
		local function change()
			x = 8
			return 2
		end
		local _exp = x
		expect(math.max(_exp, change())).to.equal(7)
		x = 7
		local _exp_1 = x
		expect(bit32.band(_exp_1, change(), 26)).to.equal(2)
		x = 7
		local _exp_2 = x
		expect(#table.create(_exp_2, change())).to.equal(7)
		expect(x).to.equal(8)
	end
end
return {
	test = test,
}
-- CASE 311
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local x = 7
		local function change()
			x += 1
			return 2
		end
		local max = math.max
		local _exp = change()
		local _exp_1 = x
		expect(max(_exp, _exp_1, change())).to.equal(8)
		expect(x).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 323
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local original = { 1 }
		local xs = original
		local text = "abc"
		local function change()
			xs = {}
			text = "xyz"
			return 1
		end
		local _exp = xs
		table.insert(_exp, change() + 1, 7)
		expect(table.concat(original, ",")).to.equal("1,7")
		expect(#xs).to.equal(0)
		text = "abc"
		local _exp_1 = text
		expect(string.sub(_exp_1, change())).to.equal("abc")
		expect(text).to.equal("xyz")
	end
end
return {
	test = test,
}
-- CASE 341
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local seen = {}
		local function observe(a, b)
			table.insert(seen, a)
			table.insert(seen, b)
		end
		local x = 1
		local _exp = x
		x = 5
		observe(_exp, x)
		expect(seen[1]).to.equal(1)
		expect(seen[2]).to.equal(5)
		expect(x).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 354
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local count = 0
		local function first(equal, _value)
			return equal
		end
		local function check(self, other)
			if type(self) == "number" then
				return self == 0
			end
			local _exp = self == other
			local _original = count
			count += 1
			return first(_exp, _original)
		end
		local meta = {
			__eq = function()
				return count == 0
			end,
		}
		local a = setmetatable({
			check = check,
		}, meta)
		local b = setmetatable({}, meta)
		expect(a:check(b)).to.equal(true)
		expect(count).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 374
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local seen = {}
		local function observe(a, b)
			table.insert(seen, a)
			table.insert(seen, b)
		end
		local y = 10
		local _exp = y
		y += 7
		observe(_exp, y)
		expect(seen[1]).to.equal(10)
		expect(seen[2]).to.equal(17)
	end
end
return {
	test = test,
}
-- CASE 386
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 1, 2, 3 }
		local seen = {}
		local function observe(size, popped)
			table.insert(seen, size)
			table.insert(seen, popped)
		end
		-- arr.size() must be read before arr.pop() shrinks the array
		local _exp = #arr
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		observe(_exp, _result)
		expect(seen[1]).to.equal(3)
		expect(seen[2]).to.equal(3)
		expect(#arr).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 400
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local state = {
			value = 1,
		}
		local function bump()
			state.value = 100
			return 2
		end
		local seen = {}
		local function observe(a, b)
			table.insert(seen, a)
			table.insert(seen, b)
		end
		observe(state.value, bump())
		expect(seen[1]).to.equal(1)
		expect(seen[2]).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 416
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 10, 20 }
		-- both arguments must be read before the first insertion changes the array
		local _arg0 = arr[#arr]
		local _arg1 = arr[#arr]
		-- ▼ Array.push ▼
		table.insert(arr, _arg0)
		table.insert(arr, _arg1)
		-- ▲ Array.push ▲
		expect(#arr).to.equal(4)
		expect(arr[3]).to.equal(20)
		expect(arr[4]).to.equal(20)
	end
end
return {
	test = test,
}
-- CASE 425
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 10, 20 }
		local _arg0 = arr[1]
		-- ▼ Array.unshift ▼
		table.insert(arr, 1, arr[#arr])
		table.insert(arr, 1, _arg0)
		-- ▲ Array.unshift ▲
		expect(#arr).to.equal(4)
		expect(arr[1]).to.equal(10)
		expect(arr[2]).to.equal(20)
		expect(arr[3]).to.equal(10)
		expect(arr[4]).to.equal(20)
	end
end
return {
	test = test,
}
-- CASE 435
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 1, 2 }
		local original = arr
		local thirdArgs = {}
		local _exp = arr
		local _arg0 = function(value, index, source)
			table.insert(thirdArgs, source)
			arr = { 99 }
		end
		for _k, _v in _exp do
			_arg0(_v, _k - 1, _exp)
		end
		expect(#thirdArgs).to.equal(2)
		expect(thirdArgs[1]).to.equal(original)
		expect(thirdArgs[2]).to.equal(original)
	end
end
return {
	test = test,
}
-- CASE 448
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 3, 1, 2 }
		local original = arr
		local _exp = arr
		table.sort(_exp, function(a, b)
			arr = { 42 }
			return a < b
		end)
		local sorted = _exp
		expect(sorted).to.equal(original)
		expect(sorted[1]).to.equal(1)
		expect(sorted[2]).to.equal(2)
		expect(sorted[3]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 461
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local map = {}
		local original = map
		local function evil()
			map = {}
			return 5
		end
		local _exp = map
		_exp.k = evil()
		expect(original.k).to.equal(5)
		expect(map.k).never.to.be.ok()
	end
end
return {
	test = test,
}
-- CASE 473
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local order = {}
		local function key()
			table.insert(order, "key")
			return "k"
		end
		local function value()
			table.insert(order, "value")
			return 1
		end
		local map = {}
		map[key()] = value()
		local result = map
		expect(result).to.equal(map)
		expect(order[1]).to.equal("key")
		expect(order[2]).to.equal("value")
	end
end
return {
	test = test,
}
-- CASE 490
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local set = {}
		local original = set
		local function evil()
			set = {}
			return 1
		end
		local _exp = set
		_exp[evil()] = true
		local result = _exp
		expect(result).to.equal(original)
		expect(original[1] ~= nil).to.equal(true)
		expect(set[1] ~= nil).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 503
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local map = {
			a = "b",
		}
		local wrapper = {
			key = "a",
		}
		local _arg0 = wrapper.key
		-- ▼ Map.delete ▼
		local _valueExisted = map[_arg0] ~= nil
		map[_arg0] = nil
		-- ▲ Map.delete ▲
		local existed = _valueExisted
		expect(existed).to.equal(true)
		local _arg0_1 = wrapper.key
		-- ▼ Map.delete ▼
		local _valueExisted_1 = map[_arg0_1] ~= nil
		map[_arg0_1] = nil
		-- ▲ Map.delete ▲
		expect(_valueExisted_1).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 511
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local x = 1
		local function effect()
			x = 50
			return 2
		end
		local arr = { effect }
		local _exp = x
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local text = `a{_exp}b{_result()}c{x}`
		expect(text).to.equal("a1b2c50")
	end
end
return {
	test = test,
}
-- CASE 522
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local x = 3
		local arr = { 10 }
		-- left operand `x` must be read before `arr.pop()!` runs (and before its result is used)
		local _exp = x
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		x = 100
		local result = _exp + (_result + x * 0)
		expect(result).to.equal(13)
		expect(x).to.equal(100)
	end
end
return {
	test = test,
}
-- CASE 531
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local x = 7
		local arr = { 1 }
		local _exp = x
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		x = 8
		local combined = { _exp, _result, x }
		expect(combined[1]).to.equal(7)
		expect(combined[2]).to.equal(1)
		expect(combined[3]).to.equal(8)
	end
end
return {
	test = test,
}
-- CASE 540
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local order = {}
		local arr = { 1, 2, 3 }
		local function getCallback()
			table.insert(order, "callback")
			return function(acc, v)
				return acc + v
			end
		end
		local function getInitial()
			table.insert(order, "initial")
			return 10
		end
		local _arg0 = getCallback()
		-- ▼ ReadonlyArray.reduce ▼
		local _result = getInitial()
		for _i = 1, #arr do
			_result = _arg0(_result, arr[_i], _i - 1, arr)
		end
		-- ▲ ReadonlyArray.reduce ▲
		local total = _result
		expect(total).to.equal(16)
		expect(order[1]).to.equal("callback")
		expect(order[2]).to.equal("initial")
	end
end
return {
	test = test,
}
-- CASE 557
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local order = {}
		local function getStr()
			table.insert(order, "object")
			return "hello"
		end
		local function getIndex()
			table.insert(order, "arg")
			return 2
		end
		expect(string.sub(getStr(), getIndex(), 3)).to.equal("el")
		expect(order[1]).to.equal("object")
		expect(order[2]).to.equal("arg")
	end
end
return {
	test = test,
}
-- CASE 572
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local replacements = {}
		local seen = {}
		local function observe(value, size)
			table.insert(seen, value)
			table.insert(seen, size)
		end
		local _exp = (string.gsub("x", "x", function()
			replacements.x = 1
			return "y"
		end))
		-- ▼ ReadonlyMap.size ▼
		local _size = 0
		for _ in replacements do
			_size += 1
		end
		-- ▲ ReadonlyMap.size ▲
		observe(_exp, _size)
		expect(seen[1]).to.equal("y")
		expect(seen[2]).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 590
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = {}
		local fmt = "%d"
		-- string.format("%d", <table>) errors; TS evaluates all arguments before push
		-- mutates anything, so the array must be untouched
		expect(function()
			local _arg1 = string.format(fmt, {})
			-- ▼ Array.push ▼
			table.insert(arr, "a")
			table.insert(arr, _arg1)
			-- ▲ Array.push ▲
			return #arr
		end).to.throw()
		expect(#arr).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 599
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local frozen = table.freeze({ 1 })
		local value = 0
		local function observe(removed, assigned)
			return removed ~= nil and assigned > 0
		end
		local success = pcall(function()
			local _exp = table.remove(frozen, 1)
			value = 1
			return observe(_exp, value)
		end)
		expect(success).to.equal(false)
		expect(value).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 610
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local Weird
		do
			Weird = setmetatable({}, {
				__tostring = function()
					return "Weird"
				end,
			})
			Weird.__index = Weird
			function Weird.new(...)
				local self = setmetatable({}, Weird)
				return self:constructor(...) or self
			end
			function Weird:constructor()
				self.map = {}
			end
			function Weird:toString()
				self.map.x = 1
				return "weird"
			end
			function Weird:__tostring()
				return self:toString()
			end
		end
		local w = Weird.new()
		local seen = {}
		local function observe(text, size)
			table.insert(seen, text)
			table.insert(seen, size)
		end
		-- `${w}` calls toString() (mapped to __tostring) which mutates the map, so the
		-- map size read afterwards must observe the mutation
		local _exp = `{w}`
		-- ▼ ReadonlyMap.size ▼
		local _size = 0
		for _ in w.map do
			_size += 1
		end
		-- ▲ ReadonlyMap.size ▲
		observe(_exp, _size)
		expect(seen[1]).to.equal("weird")
		expect(seen[2]).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 631
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 1, 2, 3 }
		local function getCallback()
			arr = { 100 }
			return function(v)
				return v * 2
			end
		end
		local _exp = arr
		local _arg0 = getCallback()
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		local mapped = _newValue
		expect(#mapped).to.equal(3)
		expect(mapped[3]).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 642
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 1, 2, 3, 4 }
		local original = arr
		local thirdArgs = {}
		local _exp = arr
		local _arg0 = function(v, i, source)
			table.insert(thirdArgs, source)
			arr = { 9 }
			return v % 2 == 0
		end
		-- ▼ ReadonlyArray.filter ▼
		local _newValue = {}
		local _length = 0
		for _k, _v in _exp do
			if _arg0(_v, _k - 1, _exp) == true then
				_length += 1
				_newValue[_length] = _v
			end
		end
		-- ▲ ReadonlyArray.filter ▲
		local evens = _newValue
		expect(#evens).to.equal(2)
		expect(#thirdArgs).to.equal(4)
		expect(thirdArgs[4]).to.equal(original)
	end
end
return {
	test = test,
}
-- CASE 656
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 1, 2, 3 }
		local function getPredicate()
			table.insert(arr, 4)
			return function(v)
				return v <= 4
			end
		end
		local _arg0 = getPredicate()
		-- ▼ ReadonlyArray.every ▼
		local _result = true
		for _k, _v in arr do
			if not _arg0(_v, _k - 1, arr) then
				_result = false
				break
			end
		end
		-- ▲ ReadonlyArray.every ▲
		expect(_result).to.equal(true)
		expect(#arr).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 666
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 1, 2, 3 }
		local _exp = arr
		local _arg0 = function(v)
			arr = { 42 }
			return v == 3
		end
		-- ▼ ReadonlyArray.find ▼
		local _result
		for _i, _v in _exp do
			if _arg0(_v, _i - 1, _exp) == true then
				_result = _v
				break
			end
		end
		-- ▲ ReadonlyArray.find ▲
		local found = _result
		expect(found).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 675
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 10, 30 }
		local i = 0
		local seen = {}
		local function value()
			table.insert(seen, i)
			return 20
		end
		i += 1
		table.insert(arr, i + 1, value())
		expect(seen[1]).to.equal(1)
		expect(arr[2]).to.equal(20)
		expect(#arr).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 689
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 10, 20, 30 }
		local function index()
			table.insert(arr, 40)
			return 3
		end
		-- the argument is evaluated first, so index 3 refers to the array after the push
		expect(table.remove(arr, index() + 1)).to.equal(40)
		expect(#arr).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 702
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = 1
		local function f()
			a = 5
			return 2
		end
		local _left = a
		expect(_left + f()).to.equal(3)
		expect(a).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 712
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local x = 2
		local function f()
			x = 100
			return 10
		end
		local _readable = x
		x = _readable * f()
		expect(x).to.equal(20)
	end
end
return {
	test = test,
}
-- CASE 722
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local map = {
			k = 1,
		}
		local function key()
			map = {
				k = 2,
			}
			return "k"
		end
		local _exp = map
		expect(_exp[key()]).to.equal(1)
		expect(map.k).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 732
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local v1 = Vector2.new(1, 2)
		local function swap()
			local other = Vector2.new(10, 20)
			v1 = Vector2.new(0, 0)
			return other
		end
		local _exp = v1
		local sum = _exp + swap()
		expect(sum.X).to.equal(11)
		expect(sum.Y).to.equal(22)
	end
end
return {
	test = test,
}
-- CASE 744
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { "a", "b" }
		local function separator()
			arr = { "z" }
			return "-"
		end
		local _exp = arr
		expect(table.concat(_exp, separator())).to.equal("a-b")
	end
end
return {
	test = test,
}
-- CASE 753
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local map = {
			k = 1,
		}
		local original = map
		local function key()
			map = {
				k = 2,
			}
			return "k"
		end
		local _exp = map
		local _arg0 = key()
		-- ▼ Map.delete ▼
		local _valueExisted = _exp[_arg0] ~= nil
		_exp[_arg0] = nil
		-- ▲ Map.delete ▲
		expect(_valueExisted).to.equal(true)
		expect(original.k ~= nil).to.equal(false)
		expect(map.k ~= nil).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 765
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 1, 2 }
		local function value()
			table.insert(arr, 99)
			return 99
		end
		-- the argument is evaluated before the search runs, so 99 is present
		expect(table.find(arr, value()) ~= nil).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 775
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local cond = math.floor(1.5) == 1
		-- the receiver must be evaluated to a single map — if the conditional were
		-- re-evaluated for each internal use of the macro, the write would land on a
		-- different allocation than the returned map
		local _exp = (if cond then {
			[1] = 1,
		} else {
			[2] = 2,
		})
		_exp[3] = 3
		local m = _exp
		expect(m[3]).to.equal(3)
		expect(m[1]).to.equal(1)
		-- ▼ ReadonlyMap.size ▼
		local _size = 0
		for _ in m do
			_size += 1
		end
		-- ▲ ReadonlyMap.size ▲
		expect(_size).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 786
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
		expect((table.find(arr, getValue(), getFrom() + 1) or 0) - 1).to.equal(1)
		expect(order[1]).to.equal("value")
		expect(order[2]).to.equal("from")
	end
end
return {
	test = test,
}
-- CASE 802
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function fib(n)
			return if n < 2 then n else fib(n - 1) + fib(n - 2)
		end
		local arr = { 1, 2, 3 }
		local _exp = fib(4)
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _result }
		expect(values[1]).to.equal(3)
		expect(values[2]).to.equal(3)
		expect(#arr).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 813
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local n = 0
		local function bumpN()
			n += 5
			return 1
		end
		local arr = { 10, 20 }
		local _exp = n
		local _exp_1 = bumpN()
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _exp_1, _result }
		expect(values[1]).to.equal(0)
		expect(values[2]).to.equal(1)
		expect(values[3]).to.equal(20)
		expect(n).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 827
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local n = 0
		local function bumpN()
			n += 5
			return 1
		end
		local arr = { 10, 20 }
		local values = {}
		-- same ordering constraint, but through a macro's argument list
		local _arg0 = n
		local _arg1 = bumpN()
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		-- ▼ Array.push ▼
		table.insert(values, _arg0)
		table.insert(values, _arg1)
		table.insert(values, _result)
		-- ▲ Array.push ▲
		expect(values[1]).to.equal(0)
		expect(values[2]).to.equal(1)
		expect(values[3]).to.equal(20)
		expect(n).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 843
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local state = {
			n = 1,
		}
		local function bump()
			state.n += 1
			return state.n
		end
		local arr = { 10, 20 }
		local _exp = state.n
		local _exp_1 = bump()
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _exp_1, _result }
		expect(values[1]).to.equal(1)
		expect(values[2]).to.equal(2)
		expect(values[3]).to.equal(20)
	end
end
return {
	test = test,
}
-- CASE 856
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local target = { 1, 2, 3 }
		local original = target
		local function rebind()
			target = { 9 }
			return 99
		end
		local _exp = target
		table.insert(_exp, rebind())
		expect(#original).to.equal(4)
		expect(original[4]).to.equal(99)
		expect(#target).to.equal(1)
		expect(target[1]).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 870
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local holder = {
			items = { 1, 2, 3 },
		}
		local original = holder.items
		local function swap()
			holder.items = { 9 }
			return 99
		end
		table.insert(holder.items, swap())
		expect(#original).to.equal(4)
		expect(original[4]).to.equal(99)
		expect(#holder.items).to.equal(1)
		expect(holder.items[1]).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 884
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local function make()
			calls += 1
			return { 1, 2, 3 }
		end
		local _exp = make()
		-- ▼ Array.pop ▼
		local _length = #_exp
		local _result = _exp[_length]
		_exp[_length] = nil
		-- ▲ Array.pop ▲
		expect(_result).to.equal(3)
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 894
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function makeUnsorted()
			return { 3, 1, 2 }
		end
		-- sort mutates the receiver and returns it — if the effect-free call were re-evaluated
		-- per use, the returned array would be a fresh, unsorted allocation
		local _exp = makeUnsorted()
		table.sort(_exp)
		local sorted = _exp
		expect(sorted[1]).to.equal(1)
		expect(sorted[2]).to.equal(2)
		expect(sorted[3]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 906
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local n = 0
		local arr = { 1, 2, 3 }
		-- the inline callback's body is analyzed too — its write to `n` must keep the
		-- earlier raw read of `n` ahead of the map loop
		local _exp = n
		local _arg0 = function(v)
			n += 1
			return v
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#arr)
		for _k, _v in arr do
			_newValue[_k] = _arg0(_v, _k - 1, arr)
		end
		-- ▲ ReadonlyArray.map ▲
		local values = { _exp, _newValue }
		expect(values[1]).to.equal(0)
		expect(n).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 922
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 1, 2 }
		local function addNine()
			table.insert(arr, 9)
			return 3
		end
		local _array = {}
		local _length = #_array
		local _arrLength = #arr
		table.move(arr, 1, _arrLength, _length + 1, _array)
		_length += _arrLength
		_array[_length + 1] = addNine()
		local result = _array
		expect(#result).to.equal(3)
		expect(result[1]).to.equal(1)
		expect(result[2]).to.equal(2)
		expect(result[3]).to.equal(3)
		expect(#arr).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 936
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local obj = {
			x = 5,
		}
		local arr = { 1, 2, 3 }
		local _exp = obj.x
		local _arg0 = function(a, b)
			return a + b
		end
		-- ▼ ReadonlyArray.reduce ▼
		local _result = 0
		for _i = 1, #arr do
			_result = _arg0(_result, arr[_i], _i - 1, arr)
		end
		-- ▲ ReadonlyArray.reduce ▲
		local values = { _exp, _result }
		expect(values[1]).to.equal(5)
		expect(values[2]).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 944
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 1, 2, 3 }
		local _exp = Vector3.new(4, 5, 6).X
		local _exp_1 = UDim.new(0.5, 12).Offset
		local _exp_2 = UDim2.new(UDim.new(0.25, 1), UDim.new(0.75, 2)).Y.Scale
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _exp_1, _exp_2, _result }
		expect(values[1]).to.equal(4)
		expect(values[2]).to.equal(12)
		expect(values[3]).to.equal(0.75)
		expect(values[4]).to.equal(3)
		expect(#arr).to.equal(2)
		local other = { 1, 2, 3 }
		local _exp_3 = ColorSequence.new(Color3.new(0.25, 0.5, 0.75))
		-- ▼ Array.pop ▼
		local _length_1 = #other
		local _result_1 = other[_length_1]
		other[_length_1] = nil
		-- ▲ Array.pop ▲
		local sequenceValues = { _exp_3, _result_1 }
		expect(sequenceValues[1].Keypoints[1].Value.R).to.equal(0.25)
		expect(sequenceValues[2]).to.equal(3)
		expect(#other).to.equal(2)
		local constrained = { 1, 2, 3 }
		local keypoints = { ColorSequenceKeypoint.new(0, Color3.new(1, 0, 0)), ColorSequenceKeypoint.new(1, Color3.new(0, 0, 1)) }
		local _exp_4 = ColorSequence.new(keypoints)
		-- ▼ Array.pop ▼
		local _length_2 = #constrained
		local _result_2 = constrained[_length_2]
		constrained[_length_2] = nil
		-- ▲ Array.pop ▲
		local constrainedValues = { _exp_4, _result_2 }
		expect(#constrainedValues[1].Keypoints).to.equal(2)
		expect(constrainedValues[2]).to.equal(3)
		expect(#constrained).to.equal(2)
		local geometry = { 1, 2, 3 }
		local position = Vector3.new(1, 2, 3)
		local min2 = Vector2.new(0, 0)
		local max2 = Vector2.new(4, 5)
		local min3 = Vector3.new(0, 0, 0)
		local max3 = Vector3.new(4, 5, 6)
		local min16 = Vector3int16.new(0, 0, 0)
		local max16 = Vector3int16.new(4, 5, 6)
		local _exp_5 = CFrame.new(position).X
		local _exp_6 = Ray.new(position, max3).Origin.X
		local _exp_7 = Rect.new(min2, max2).Width
		local _exp_8 = Region3.new(min3, max3).Size.X
		local _exp_9 = Region3int16.new(min16, max16).Max.Z
		local _exp_10 = BrickColor.new(1, 0, 0).r
		-- ▼ Array.pop ▼
		local _length_3 = #geometry
		local _result_3 = geometry[_length_3]
		geometry[_length_3] = nil
		-- ▲ Array.pop ▲
		local geometryValues = { _exp_5, _exp_6, _exp_7, _exp_8, _exp_9, _exp_10, _result_3 }
		expect(geometryValues[1]).to.equal(1)
		expect(geometryValues[2]).to.equal(1)
		expect(geometryValues[3]).to.equal(4)
		expect(geometryValues[4]).to.equal(4)
		expect(geometryValues[5]).to.equal(6)
		expect(geometryValues[6] >= 0).to.equal(true)
		expect(geometryValues[7]).to.equal(3)
		expect(#geometry).to.equal(2)
		local numbers = { 1, 2, 3 }
		local _exp_11 = NumberSequence.new(1, 2)
		-- ▼ Array.pop ▼
		local _length_4 = #numbers
		local _result_4 = numbers[_length_4]
		numbers[_length_4] = nil
		-- ▲ Array.pop ▲
		local numberSequenceValues = { _exp_11, _result_4 }
		expect(numberSequenceValues[1].Keypoints[1].Value).to.equal(1)
		expect(numberSequenceValues[2]).to.equal(3)
		expect(#numbers).to.equal(2)
		local bounded = { 1, 2, 3 }
		local _exp_12 = NumberRange.new(-1, 1).Max
		local _exp_13 = ColorSequenceKeypoint.new(0.5, Color3.new(1, 0, 0)).Time
		local _exp_14 = NumberSequenceKeypoint.new(0.5, 2, 0.25).Value
		local _exp_15 = CFrame.new(0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1).X
		-- ▼ Array.pop ▼
		local _length_5 = #bounded
		local _result_5 = bounded[_length_5]
		bounded[_length_5] = nil
		-- ▲ Array.pop ▲
		local boundedValues = { _exp_12, _exp_13, _exp_14, _exp_15, _result_5 }
		expect(boundedValues[1]).to.equal(1)
		expect(boundedValues[2]).to.equal(0.5)
		expect(boundedValues[3]).to.equal(2)
		expect(boundedValues[4]).to.equal(0)
		expect(boundedValues[5]).to.equal(3)
		expect(#bounded).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 1022
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local double = function(x)
			return x * 2
		end
		local arr = { 1, 2, 3 }
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#arr)
		for _k, _v in arr do
			_newValue[_k] = double(_v, _k - 1, arr)
		end
		-- ▲ ReadonlyArray.map ▲
		local results = _newValue
		expect(results[1]).to.equal(2)
		expect(results[3]).to.equal(6)
		-- keep `arr` a live let-binding so the compiler cannot const-fold the receiver
		arr = {}
		expect(#arr).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 1033
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local log = ""
		local function classify(n)
			local out = ""
			do
				local i = 0
				local _shouldIncrement = false
				while true do
					if _shouldIncrement then
						i += 1
					else
						_shouldIncrement = true
					end
					if not (i < n) then
						break
					end
					if i == 2 then
						continue
					end
					out ..= "i"
				end
			end
			local j = n
			while j > 0 do
				j -= 1
				if j == 0 then
					break
				end
			end
			repeat
				do
					out ..= "d"
				end
			until not false
			repeat
				if n == 3 then
					out ..= "3"
					break
				end
				out ..= "?"
				break
			until true
			TS.try(function()
				if n > 100 then
					error("too big")
				end
				out ..= "t"
			end, function(e)
				local _readable = log
				log = _readable .. tostring(e)
			end, function()
				out ..= "f"
			end)
			return out
		end
		local arr = { 1, 2, 3 }
		local _exp = classify(3)
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _result }
		expect(values[1]).to.equal("iid3tf")
		expect(values[2]).to.equal(3)
		expect(log).to.equal("")
	end
end
return {
	test = test,
}
-- CASE 1074
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function sum(_param, _param_1, d)
			local a = _param[1]
			local b = _param[2]
			local c = _param_1.c
			if d == nil then
				d = 4
			end
			return a + b + c + d
		end
		local arr = { 1, 2, 3 }
		local _exp = sum({ 1, 2 }, {
			c = 3,
		})
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _result }
		expect(values[1]).to.equal(10)
		expect(values[2]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1084
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local key = 1
		local scores = { 1, 2 }
		local function step()
			local _original = key
			key += 1
			return _original
		end
		local _key = key
		local row = {
			[_key] = (table.find(scores, step()) or 0) - 1,
		}
		local _key_1 = key
		local map = {
			[_key_1] = (table.find(scores, step()) or 0) - 1,
		}
		expect(row[1]).to.equal(0)
		expect(map[2]).to.equal(1)
		expect(key).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1099
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local key = 0
		local factories = { function()
			key += 1
			return {
				[key] = function(self)
					return key
				end,
			}
		end }
		local _key = key
		local row = {
			[_key] = factories[1](),
		}
		local _self = row[0]
		expect(_self[1](_self)).to.equal(1)
		expect(key).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 1114
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local key = 1
		local function step()
			local _original = key
			key += 1
			return _original
		end
		local _map = {
			[0] = step(),
		}
		local _key = key
		_map[_key] = step()
		local _key_1 = key
		_map[_key_1] = step()
		local map = _map
		local _object = table.clone({
			[0] = step(),
		})
		setmetatable(_object, nil)
		local _key_2 = key
		_object[_key_2] = step()
		local row = _object
		expect(map[0]).to.equal(1)
		expect(map[2]).to.equal(2)
		expect(map[3]).to.equal(3)
		expect(row[0]).to.equal(4)
		expect(row[5]).to.equal(5)
		expect(key).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 1135
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local base = { 1, 2 }
		local key = "k"
		local function build()
			local _array = {}
			local _length = #_array
			local _baseLength = #base
			table.move(base, 1, _baseLength, _length + 1, _array)
			_length += _baseLength
			_array[_length + 1] = 3
			local copy = _array
			local obj = {
				[key] = #copy,
			}
			local _object = {
				x = 1,
			}
			for _k, _v in obj do
				_object[_k] = _v
			end
			local merged = _object
			return merged.k + merged.x
		end
		local arr = { 1, 2, 3 }
		local _exp = build()
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _result }
		expect(values[1]).to.equal(4)
		expect(values[2]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1150
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 0
		local function key()
			value = 1
			return "method"
		end
		local function makeObject()
			return {
				[key()] = function(self) end,
			}
		end
		local seen = {}
		local function observe(object, mapped)
			table.insert(seen, object)
			table.insert(seen, mapped)
		end
		local _exp = makeObject()
		local _exp_1 = { 0 }
		local _arg0 = function()
			return value
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp_1)
		for _k, _v in _exp_1 do
			_newValue[_k] = _arg0(_v, _k - 1, _exp_1)
		end
		-- ▲ ReadonlyArray.map ▲
		observe(_exp, _newValue[1])
		expect(seen[2]).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 1170
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local n = 0
		local function gen()
			return TS.generator(function()
				n += 1
				coroutine.yield(n)
			end)
		end
		local function drain()
			local total = 0
			for _result in gen().next do
				if _result.done then
					break
				end
				local v = _result.value
				total += v
			end
			return total
		end
		local arr = { 1, 2, 3 }
		-- drain iterates a generator (user code) — the read of `n` must stay ahead of it
		local _exp = n
		local _exp_1 = drain()
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _exp_1, _result }
		expect(values[1]).to.equal(0)
		expect(values[2]).to.equal(1)
		expect(values[3]).to.equal(3)
		expect(n).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 1192
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local isOdd
		local function isEven(n)
			return if n == 0 then true else isOdd(n - 1)
		end
		function isOdd(n)
			return if n == 0 then false else isEven(n - 1)
		end
		local arr = { 1, 2, 3 }
		local _exp = isEven(4)
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _result }
		expect(values[1]).to.equal(true)
		expect(values[2]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1205
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local constructed = 0
		local Counter
		do
			Counter = setmetatable({}, {
				__tostring = function()
					return "Counter"
				end,
			})
			Counter.__index = Counter
			function Counter.new(...)
				local self = setmetatable({}, Counter)
				return self:constructor(...) or self
			end
			function Counter:constructor()
				self.value = 0
				constructed += 1
			end
			function Counter:bump()
				self.value += 1
				return self.value
			end
		end
		local function make()
			local c = Counter.new()
			return c:bump()
		end
		local arr = { 1, 2, 3 }
		-- make() constructs and calls methods — unknown code, ordered ahead of pop
		local _exp = constructed
		local _exp_1 = make()
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _exp_1, _result }
		expect(values[1]).to.equal(0)
		expect(values[2]).to.equal(1)
		expect(values[3]).to.equal(3)
		expect(constructed).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 1230
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function describe(value)
			assert(value ~= nil)
			if type(value) == "number" then
				return `n{value}`
			end
			return typeof(value)
		end
		local arr = { 1, 2, 3 }
		local _exp = describe(5)
		local _exp_1 = describe("x")
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _exp_1, _result }
		expect(values[1]).to.equal("n5")
		expect(values[2]).to.equal("string")
		expect(values[3]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1245
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local state = {
			n = 1,
			m = 2,
		}
		local keys = { "n", "m" }
		local function bumpAll()
			state.n += 10
			state[keys[2]] *= 2
			state.n += 1
			return state.n + state.m
		end
		local arr = { 1, 2, 3 }
		-- bumpAll writes the table `state` reads from — the earlier read stays ahead
		local _exp = state.n
		local _exp_1 = bumpAll()
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _exp_1, _result }
		expect(values[1]).to.equal(1)
		expect(values[2]).to.equal(16)
		expect(values[3]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1262
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local obj = {
			n = 5,
		}
		local function primitiveTemplate(x)
			return `v={x}`
		end
		local function objectTemplate()
			return `{obj.n}`
		end
		local arr = { 1, 2, 3 }
		local _exp = objectTemplate()
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { primitiveTemplate(1), _exp, _result }
		expect(values[1]).to.equal("v=1")
		expect(values[2]).to.equal("5")
		expect(values[3]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1277
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 1, 2, 3 }
		local function bothDefined(a, b)
			return a ~= nil and b ~= nil
		end
		local function findWorkspace()
			return game:FindFirstChild("Workspace")
		end
		local _exp = findWorkspace()
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		expect(bothDefined(_exp, _result)).to.equal(true)
		local _exp_1 = game:GetChildren()
		-- ▼ Array.pop ▼
		local _length_1 = #arr
		local _result_1 = arr[_length_1]
		arr[_length_1] = nil
		-- ▲ Array.pop ▲
		expect(bothDefined(_exp_1, _result_1)).to.equal(true)
		expect(#arr).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 1290
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local workspace = game:GetService("Workspace")
		local arr = { 1, 2, 3 }
		-- an instance property read may throw and pop's frozen-table write may throw, so
		-- error interleaving forces the read ahead of pop's statements
		local _exp = workspace.Name
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, tostring(_result) }
		expect(values[1]).to.equal("Workspace")
		expect(values[2]).to.equal("3")
	end
end
return {
	test = test,
}
-- CASE 1300
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local x = 2
		local function f()
			x = 100
			return 10
		end
		local _readable = x
		x = _readable * f()
		local y = x
		expect(y).to.equal(20)
		expect(x).to.equal(20)
	end
end
return {
	test = test,
}
-- CASE 1311
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local n = 0
		local function first()
			n = 1
			return "a"
		end
		local function second()
			n = 2
			return "b"
		end
		local arr = { 1, 2, 3 }
		-- both helpers write `n` — their relative order (and their order against pop) is fixed
		local _exp = first()
		local _exp_1 = second()
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _exp_1, _result }
		expect(values[1]).to.equal("a")
		expect(values[2]).to.equal("b")
		expect(values[3]).to.equal(3)
		expect(n).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 1330
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 10, 20, 30 }
		local _arg0 = function(v)
			return v == 20
		end
		-- ▼ ReadonlyArray.findIndex ▼
		local _result = -1
		for _i, _v in arr do
			if _arg0(_v, _i - 1, arr) == true then
				_result = _i - 1
				break
			end
		end
		-- ▲ ReadonlyArray.findIndex ▲
		local index = _result
		expect(index).to.equal(1)
		local _arg0_1 = function(v)
			return v == 99
		end
		-- ▼ ReadonlyArray.findIndex ▼
		local _result_1 = -1
		for _i, _v in arr do
			if _arg0_1(_v, _i - 1, arr) == true then
				_result_1 = _i - 1
				break
			end
		end
		-- ▲ ReadonlyArray.findIndex ▲
		expect(_result_1).to.equal(-1)
		-- keep `arr` a live let-binding so the receiver is not const-folded
		arr = {}
		local _arg0_2 = function(v)
			return v == 1
		end
		-- ▼ ReadonlyArray.findIndex ▼
		local _result_2 = -1
		for _i, _v in arr do
			if _arg0_2(_v, _i - 1, arr) == true then
				_result_2 = _i - 1
				break
			end
		end
		-- ▲ ReadonlyArray.findIndex ▲
		expect(_result_2).to.equal(-1)
	end
end
return {
	test = test,
}
-- CASE 1340
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 10, 20, 30 }
		local n = 0
		local function pair()
			n += 1
			return { 1, 99 }
		end
		-- the spread unpacks into temporaries as part of its operand's prereqs, ordered
		-- against everything after it
		local _spread0, _spread1 = unpack(pair())
		table.insert(arr, _spread0 + 1, _spread1)
		expect(arr[1]).to.equal(10)
		expect(arr[2]).to.equal(99)
		expect(#arr).to.equal(4)
		expect(n).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 1356
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local arr = { 10 }
		local value = { 99 }
		local _spread0 = unpack(value)
		table.insert(arr, 1, _spread0)
		expect(arr[1]).to.equal(99)
		expect(arr[2]).to.equal(10)
	end
end
return {
	test = test,
}
-- CASE 1364
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local impl = function()
			return 5
		end
		local function callImpl()
			return impl()
		end
		local arr = { 1, 2, 3 }
		-- `impl` is a let binding, so callImpl's body cannot be summarized precisely — its
		-- call must stay ordered ahead of pop's mutation
		local _exp = callImpl()
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _result }
		expect(values[1]).to.equal(5)
		expect(values[2]).to.equal(3)
		impl = function()
			return 6
		end
		expect(callImpl()).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 1379
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function total()
			local t = 0
			for i = 1, 4 do
				t += i
			end
			return t
		end
		local arr = { 1, 2, 3 }
		local _exp = total()
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local values = { _exp, _result }
		expect(values[1]).to.equal(10)
		expect(values[2]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1393
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local order = {}
		local function a()
			table.insert(order, "a")
			return "a"
		end
		local function b()
			table.insert(order, "b")
			return "b"
		end
		local arr = { 1, 2, 3 }
		local set = {
			[a()] = true,
			[b()] = true,
		}
		expect(set.a ~= nil).to.equal(true)
		expect(set.b ~= nil).to.equal(true)
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		expect(_result).to.equal(3)
		expect(order[1]).to.equal("a")
		expect(order[2]).to.equal("b")
	end
end
return {
	test = test,
}
-- CASE 1413
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local n = 0
		local function bump()
			n += 1
			return 4
		end
		local function digits()
			return #`{n}`
		end
		-- the ternary lowers to an if-statement; its else branch runs bump(), which writes n
		local _readable = n
		local _result
		if n > 4 then
			_result = digits()
		else
			local _left = n
			_result = _left + bump()
		end
		n = _readable + _result
		expect(n).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 1427
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local n = 0
		local arr = { 1, 2, 3 }
		local function bump()
			n += 1
			return 4
		end
		-- arr.pop() forces the ternary to lower to statements, and bump() runs inside them
		local _readable = n
		-- ▼ Array.pop ▼
		local _length = #arr
		local _result = arr[_length]
		arr[_length] = nil
		-- ▲ Array.pop ▲
		local _condition = _result
		if _condition == nil then
			_condition = 0
		end
		local _result_1
		if _condition > 99 then
			_result_1 = 1
		else
			local _left = n
			_result_1 = _left + bump()
		end
		n = _readable + _result_1
		expect(n).to.equal(4)
		expect(#arr).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 1440
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local m = 0
		local _readable = m
		m = 2
		m = _readable + m
		expect(m).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 1446
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local n = 0
		local function bump()
			n += 1
			return 4
		end
		local function digits()
			return #`{n}`
		end
		local _readable = n
		local _result
		if n > 4 then
			_result = digits()
		else
			local _left = n
			_result = _left + bump()
		end
		n = _readable + _result
		local result = n
		expect(result).to.equal(4)
		expect(n).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 1460
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local obj = {
			a = 0,
		}
		local arr = { 1, 2, 3 }
		local function bump()
			obj.a += 1
			return 4
		end
		-- the popping branch forces statement lowering, and bump() writes obj.a inside it
		local _readable = obj.a
		local _result
		if obj.a > 99 then
			_result = 1
		else
			-- ▼ Array.pop ▼
			local _length = #arr
			local _result_1 = arr[_length]
			arr[_length] = nil
			-- ▲ Array.pop ▲
			local _condition = _result_1
			if _condition == nil then
				_condition = 0
			end
			_result = _condition + bump()
		end
		obj.a = _readable + _result
		expect(obj.a).to.equal(7)
		expect(#arr).to.equal(2)
	end
end
return {
	test = test,
}
