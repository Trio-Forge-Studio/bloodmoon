-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local created = 0
		local invoked = 0
		local function predicate()
			created += 1
			return function()
				invoked += 1
				return true
			end
		end
		local _exp = {}
		local _arg0 = predicate()
		-- ▼ ReadonlyArray.some ▼
		local _result = false
		for _k, _v in _exp do
			if _arg0(_v, _k - 1, _exp) then
				_result = true
				break
			end
		end
		-- ▲ ReadonlyArray.some ▲
		expect(_result).to.equal(false)
		expect(created).to.equal(1)
		expect(invoked).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 19
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function counter()
			local count = 0
			return function()
				count += 1
				return count
			end
		end
		local _exp = { 10, 20, 30 }
		local _arg0 = counter()
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		local values = _newValue
		expect(values[1]).to.equal(1)
		expect(values[2]).to.equal(2)
		expect(values[3]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 30
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local values = {}
		local function value()
			expect(#values).to.equal(0)
			calls += 1
			return calls
		end
		local _arg0 = value()
		local _arg1 = value()
		-- ▼ Array.push ▼
		table.insert(values, _arg0)
		table.insert(values, _arg1)
		-- ▲ Array.push ▲
		expect(calls).to.equal(2)
		expect(values[1]).to.equal(1)
		expect(values[2]).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 43
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local function message()
			calls += 1
			return "expected failure"
		end
		local success, reason = pcall(function()
			return assert(false, message())
		end)
		expect(success).to.equal(false)
		expect((string.find(tostring(reason), "expected failure"))).never.to.equal(nil)
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 55
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local array = {}
		local calls = 0
		local function empty()
			calls += 1
			table.insert(array, 1)
			return {}
		end
		local _ = unpack(empty())
		expect(#array).to.equal(1)
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 67
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local array = {}
		table.insert(array, 3)
		expect(array[1]).to.equal(3)
		expect(math.floor(1.5)).to.equal(1)
		local function round(mode)
			return math[mode](1.5)
		end
		expect(round("floor")).to.equal(1)
		expect(round("ceil")).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 79
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local visited = false
		local success = pcall(function()
			local _exp = math.clamp(0, 2, 1)
			local _exp_1 = { 1 }
			local _arg0 = function()
				visited = true
				return 2
			end
			-- ▼ ReadonlyArray.map ▼
			local _newValue = table.create(#_exp_1)
			for _k, _v in _exp_1 do
				_newValue[_k] = _arg0(_v, _k - 1, _exp_1)
			end
			-- ▲ ReadonlyArray.map ▲
			return { _exp, _newValue[1] }
		end)
		expect(success).to.equal(false)
		expect(visited).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 92
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local callbacks = { function()
			return 1
		end }
		local function index()
			callbacks = { function()
				return 2
			end }
			return 0
		end
		local _exp = callbacks
		expect(_exp[index() + 1]()).to.equal(1)
		expect(callbacks[1]()).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 102
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local holder = {
			callbacks = { function()
				return 1
			end },
		}
		local _exp = holder.callbacks
		local _exp_1 = { 0 }
		local _arg0 = function()
			holder.callbacks = { function()
				return 2
			end }
			return 0
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp_1)
		for _k, _v in _exp_1 do
			_newValue[_k] = _arg0(_v, _k - 1, _exp_1)
		end
		-- ▲ ReadonlyArray.map ▲
		local result = _exp[_newValue[1] + 1]()
		expect(result).to.equal(1)
		expect(holder.callbacks[1]()).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 115
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local callback = function(value)
			return value
		end
		local _fn = callback
		local _exp = { 1 }
		local _arg0 = function()
			callback = function()
				return 9
			end
			return 3
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		local result = _fn(_newValue[1])
		expect(result).to.equal(3)
		expect(callback(0)).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 127
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local array = { 1 }
		local function index()
			array = { 2 }
			return 0
		end
		local _exp = array
		expect(_exp[index() + 1]).to.equal(1)
		expect(array[1]).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 137
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local count = 0
		local function values()
			count += 1
			return count, count
		end
		local _exp = { values() }
		local _exp_1 = { 1 }
		local _arg0 = function()
			count += 100
			return 0
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp_1)
		for _k, _v in _exp_1 do
			_newValue[_k] = _arg0(_v, _k - 1, _exp_1)
		end
		-- ▲ ReadonlyArray.map ▲
		local result = _exp[_newValue[1] + 1]
		expect(result).to.equal(1)
		expect(count).to.equal(101)
	end
end
return {
	test = test,
}
-- CASE 154
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local object = {}
		local key = "before"
		local function update()
			key = "after"
			return 1
		end
		local _index = key
		object[_index] = update()
		expect(object.before).to.equal(1)
		expect(object.after).to.equal(nil)
	end
end
return {
	test = test,
}
-- CASE 166
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local count = 0
		local generator = function()
			return TS.generator(function()
				count += 1
				coroutine.yield(count)
			end)
		end
		local _exp = { 1, 2 }
		local _arg0 = function()
			local value = 0
			for _result in generator().next do
				if _result.done then
					break
				end
				local yielded = _result.value
				value = yielded
			end
			return value
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		local values = _newValue
		expect(values[1]).to.equal(1)
		expect(values[2]).to.equal(2)
		expect(count).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 184
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local callbacks = {}
		do
			local _value = 0
			local _shouldIncrement = false
			while true do
				local value = _value
				if _shouldIncrement then
					value += 2
				else
					_shouldIncrement = true
				end
				if not (value < 4) then
					break
				end
				table.insert(callbacks, function()
					return value
				end)
				value += 1
				_value = value
			end
		end
		expect(callbacks[1]()).to.equal(1)
		expect(callbacks[2]()).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 194
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local changed = false
		local success = pcall(function()
			local _exp = math.min()
			local _exp_1 = { 0 }
			local _arg0 = function()
				changed = true
				return 1
			end
			-- ▼ ReadonlyArray.map ▼
			local _newValue = table.create(#_exp_1)
			for _k, _v in _exp_1 do
				_newValue[_k] = _arg0(_v, _k - 1, _exp_1)
			end
			-- ▲ ReadonlyArray.map ▲
			local array = { _exp, _newValue[1] }
			return array
		end)
		expect(success).to.equal(false)
		expect(changed).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 210
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local original = {
			value = 0,
		}
		local holder = {
			target = original,
		}
		local change = function()
			holder.target = {
				value = 99,
			}
			return 3
		end
		holder.target.value = change()
		expect(original.value).to.equal(3)
		expect(holder.target.value).to.equal(99)
	end
end
return {
	test = test,
}
-- CASE 222
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local original = {
			value = 0,
		}
		local holder = {
			target = original,
		}
		local _exp = holder.target
		local _exp_1 = { 0 }
		local _arg0 = function()
			holder.target = {
				value = 99,
			}
			return 3
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp_1)
		for _k, _v in _exp_1 do
			_newValue[_k] = _arg0(_v, _k - 1, _exp_1)
		end
		-- ▲ ReadonlyArray.map ▲
		_exp.value = _newValue[1]
		expect(original.value).to.equal(3)
		expect(holder.target.value).to.equal(99)
	end
end
return {
	test = test,
}
-- CASE 233
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local part = Instance.new("Part")
		local original = part
		local _self = part
		local _exp = { 0 }
		local _arg0 = function()
			part = Instance.new("Part")
			return 7
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		_self:SetAttribute("value", _newValue[1])
		expect(original:GetAttribute("value")).to.equal(7)
		expect(part:GetAttribute("value")).to.equal(nil)
		original:Destroy()
		part:Destroy()
	end
end
return {
	test = test,
}
-- CASE 249
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local library = {
			floor = function(n)
				return n
			end,
		}
		local _fn = library.floor
		local _exp = { 0 }
		local _arg0 = function()
			library.floor = function()
				return 99
			end
			return 2
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		local value = _fn(_newValue[1])
		expect(value).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 260
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local divisors = {
			[0] = 2,
		}
		local i = 0
		local log = ""
		local function bump()
			log ..= tostring(i)
			return 0
		end
		local function run(xs, value)
			local _result = xs
			if _result ~= nil then
				local _ = table.find(_result, bump()) ~= nil
			end
			local _result_1 = xs
			if _result_1 ~= nil then
				local _original = i
				i += 1
				local _ = (table.find(_result_1, _original, bump() + 1) or 0) - 1
			end
			local _result_2 = value
			if _result_2 ~= nil then
				local _ = _result_2 // divisors[bump()]
			end
			local _result_3 = value
			if _result_3 ~= nil then
				i += 1
			end
		end
		run(nil, nil)
		expect(log).to.equal("")
		expect(i).to.equal(0)
		run({ 1 }, Vector3.new(8, 0, 0))
		expect(log).to.equal("011")
		expect(i).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 285
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local function apply(part)
			local _result = part
			if _result ~= nil then
				local _exp = { 0 }
				local _arg0 = function()
					part = nil
					calls += 1
					return 7
				end
				-- ▼ ReadonlyArray.map ▼
				local _newValue = table.create(#_exp)
				for _k, _v in _exp do
					_newValue[_k] = _arg0(_v, _k - 1, _exp)
				end
				-- ▲ ReadonlyArray.map ▲
				_result:SetAttribute("value", _newValue[1])
			end
			return part
		end
		local original = Instance.new("Part")
		expect(apply(original)).to.equal(nil)
		expect(original:GetAttribute("value")).to.equal(7)
		expect(calls).to.equal(1)
		apply(nil)
		expect(calls).to.equal(1)
		original:Destroy()
	end
end
return {
	test = test,
}
-- CASE 307
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function apply(object)
			local _result = object
			if _result ~= nil then
				local _fn = _result.SetAttribute
				local _exp = { 0 }
				local _arg0 = function()
					object.SetAttribute = function(self)
						return 99
					end
					return 7
				end
				-- ▼ ReadonlyArray.map ▼
				local _newValue = table.create(#_exp)
				for _k, _v in _exp do
					_newValue[_k] = _arg0(_v, _k - 1, _exp)
				end
				-- ▲ ReadonlyArray.map ▲
				_result = _fn(_result, "value", _newValue[1])
			end
			return _result
		end
		expect(apply({
			SetAttribute = function(self, name, value)
				return value
			end,
		})).to.equal(7)
		expect(apply(nil)).to.equal(nil)
	end
end
return {
	test = test,
}
-- CASE 329
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local holder = {
			values = { 1 },
		}
		local change = function()
			holder.values = { 2 }
			return 1
		end
		expect(table.find(holder.values, change()) ~= nil).to.equal(true)
		expect(holder.values[1]).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 339
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 1
		local read = function()
			return value
		end
		local _exp = value
		value = 2
		local result = _exp + value
		expect(result).to.equal(3)
		expect(read()).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 347
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 1
		local read = function()
			return value
		end
		local function invoke(callback)
			return callback()
		end
		local _exp = invoke(read)
		value = 2
		local result = _exp + value
		expect(result).to.equal(3)
		expect(read()).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 358
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 1
		local change = function()
			value = ({
				value = 9,
			}).value
			return 2
		end
		local _left = value
		local result = _left + change()
		expect(result).to.equal(3)
		expect(value).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 369
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 1
		local change = function()
			for _, _v in { 9 } do
				value = _v
				-- assignment is in the loop header
			end
			return 2
		end
		local _left = value
		local result = _left + change()
		expect(result).to.equal(3)
		expect(value).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 381
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local output = {}
		local input = setmetatable({}, {
			__len = function()
				return #output
			end,
		})
		local _arg0 = #input
		local _arg1 = #input
		-- ▼ Array.push ▼
		table.insert(output, _arg0)
		table.insert(output, _arg1)
		-- ▲ Array.push ▲
		expect(output[1]).to.equal(0)
		expect(output[2]).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 389
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local output = {}
		local meta = {
			__eq = function()
				return #output == 0
			end,
		}
		local a = setmetatable({}, meta)
		local b = setmetatable({}, meta)
		local _arg0 = a == b
		local _arg1 = a == b
		-- ▼ Array.push ▼
		table.insert(output, _arg0)
		table.insert(output, _arg1)
		-- ▲ Array.push ▲
		expect(output[1]).to.equal(true)
		expect(output[2]).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 399
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 0
		local meta = {
			__eq = function()
				value += 1
				return true
			end,
		}
		local a = setmetatable({}, meta)
		local b = setmetatable({}, meta)
		local consume = function(first, second)
			return first and second == 7
		end
		local _exp = table.find({ a }, b) ~= nil
		value = 7
		expect(consume(_exp, value)).to.equal(true)
		expect(value).to.equal(7)
	end
end
return {
	test = test,
}
-- CASE 414
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local map = {}
		local original = map
		setmetatable(map, {
			__newindex = function()
				map = {}
			end,
		})
		local _exp = map
		_exp.key = 1
		local result = _exp
		expect(result).to.equal(original)
		expect(map == original).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 427
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local callback
		callback = function(value)
			callback = function()
				return 99
			end
			return value
		end
		local _exp = { 1, 2 }
		local _arg0 = callback
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		local result = _newValue
		expect(result[1]).to.equal(1)
		expect(result[2]).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 437
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = Vector3.new(10, 20, 30)
		local b = Vector3.new(1, 2, 3)
		local c = Vector3.new(3, 4, 5)
		expect(a - (b + c)).to.equal(Vector3.new(6, 14, 22))
	end
end
return {
	test = test,
}
-- CASE 444
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect(table.concat({ 1, 2 }, ", ")).to.equal("1, 2")
	end
end
return {
	test = test,
}
-- CASE 448
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local separator = ":"
		local Value
		do
			Value = setmetatable({}, {
				__tostring = function()
					return "Value"
				end,
			})
			Value.__index = Value
			function Value.new(...)
				local self = setmetatable({}, Value)
				return self:constructor(...) or self
			end
			function Value:constructor()
			end
			function Value:toString()
				separator = "!"
				return "v"
			end
			function Value:__tostring()
				return self:toString()
			end
		end
		local _exp = { Value.new(), Value.new() }
		local _arg0 = separator
		-- ▼ ReadonlyArray.join ▼
		local _result = table.create(#_exp)
		for _k, _v in _exp do
			_result[_k] = tostring(_v)
		end
		-- ▲ ReadonlyArray.join ▲
		expect(table.concat(_result, _arg0)).to.equal("v:v")
	end
end
return {
	test = test,
}
-- CASE 459
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local object = {
			key = 0,
		}
		local original = object
		local change = function()
			object = {
				key = 9,
			}
			return 3
		end
		local _exp = object
		_exp.key = change()
		expect(original.key).to.equal(3)
		expect(object.key).to.equal(9)
		local array = { 0, 0 }
		local key = 0
		local changeKey = function()
			key = 1
			return 7
		end
		array[key + 1] = changeKey()
		expect(array[1]).to.equal(7)
		expect(array[2]).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 481
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = "before"
		local Change
		do
			Change = setmetatable({}, {
				__tostring = function()
					return "Change"
				end,
			})
			Change.__index = Change
			function Change.new(...)
				local self = setmetatable({}, Change)
				return self:constructor(...) or self
			end
			function Change:constructor()
			end
			function Change:toString()
				value = "after"
				return "!"
			end
			function Change:__tostring()
				return self:toString()
			end
		end
		local other = Change.new()
		value ..= tostring(other)
		expect(value).to.equal("before!")
	end
end
return {
	test = test,
}
-- CASE 494
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local array = { 1 }
		local original = array
		local key = function()
			array = { 9 }
			return 0
		end
		local _exp = array
		_exp[key() + 1] = 2
		expect(original[1]).to.equal(2)
		expect(array[1]).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 506
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 0
		local badKey = 0 / 0
		local consume = function(object, other)
			return other
		end
		local ok = pcall(function()
			local _exp = {
				[badKey] = true,
			}
			value = 1
			return consume(_exp, value)
		end)
		expect(ok).to.equal(false)
		expect(value).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 515
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local object = {
			run = function(value)
				return value + 1
			end,
		}
		local change = function()
			object.run = function(value)
				return value + 100
			end
			return 0
		end
		local _fn = object.run
		local _exp = { 1 }
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = change(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		expect(_fn(_newValue[1])).to.equal(1)
		object.run = function(value)
			return value + 1
		end
		local _fn_1 = object.run
		local _exp_1 = { 1 }
		-- ▼ ReadonlyArray.map ▼
		local _newValue_1 = table.create(#_exp_1)
		for _k, _v in _exp_1 do
			_newValue_1[_k] = change(_v, _k - 1, _exp_1)
		end
		-- ▲ ReadonlyArray.map ▲
		expect(_fn_1(_newValue_1[1])).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 526
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local empty = function() end
		expect(typeof((empty()))).to.equal("nil")
		expect(type((empty())) == "nil").to.equal(true)
		expect(table.concat({ 1, 2 }, if (empty()) == nil then ", " else (empty()))).to.equal("1, 2")
	end
end
return {
	test = test,
}
-- CASE 533
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 1
		local pure = function()
			return 2
		end
		local change = function()
			value = 9
			return 2
		end
		local _condition = pure
		if _condition then
			local _exp = { change }
			-- ▼ Array.pop ▼
			local _length = #_exp
			local _result = _exp[_length]
			_exp[_length] = nil
			-- ▲ Array.pop ▲
			_condition = _result
		end
		local callback = _condition
		local _left = value
		expect(_left + callback()).to.equal(3)
		expect(value).to.equal(9)
	end
end
return {
	test = test,
}
