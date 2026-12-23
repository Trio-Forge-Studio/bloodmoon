-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local defaultValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "defaultValue").default
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		expect(defaultValue).to.equal(3)
		expect(exportedValue.value).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 10
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3 }
		local target = {
			value = 0,
		}
		local array = { 0 }
		local nested = 0
		local property = 0
		local function read()
			return nil, nil, nil
		end
		local _binding, _binding_1, _binding_2 = read()
		if _binding == nil then
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			_binding = _result
		end
		target.value = _binding
		if _binding_1 == nil then
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			_binding_1 = { _result }
		end
		nested = _binding_1[1]
		if _binding_2 == nil then
			local _object = {}
			local _left = "value"
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			_object[_left] = _result
			_binding_2 = _object
		end
		property = _binding_2.value
		expect(target.value).to.equal(3)
		expect(nested).to.equal(2)
		expect(property).to.equal(1)
		expect(#values).to.equal(0)
		array[1] = 10
		expect(array[1]).to.equal(10)
	end
end
return {
	test = test,
}
-- CASE 31
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3 }
		local function read()
			return 10, nil, nil, nil
		end
		local _, a, _binding, _binding_1 = read()
		if a == nil then
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			a = _result
		end
		if _binding == nil then
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			_binding = { _result }
		end
		local b = _binding[1]
		if _binding_1 == nil then
			local _object = {}
			local _left = "value"
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			_object[_left] = _result
			_binding_1 = _object
		end
		local c = _binding_1.value
		expect(a).to.equal(3)
		expect(b).to.equal(2)
		expect(c).to.equal(1)
		expect(#values).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 44
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local first = { 0 }
		local second = { 0 }
		local dest = first
		local function slot()
			dest = second
			return 0
		end
		for _, _v in { 1, 2 } do
			local _exp = dest
			_exp[slot() + 1] = _v
		end
		expect(first[1]).to.equal(1)
		expect(second[1]).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 59
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local writes = { 0, 0 }
		local events = {}
		local function target()
			table.insert(events, "target")
			return writes
		end
		local function values()
			return TS.generator(function()
				table.insert(events, "start")
				coroutine.yield(5)
				coroutine.yield(6)
			end)
		end
		local index = 0
		for _, _v in {} do
			local _exp = target()
			local _original = index
			index += 1
			_exp[_original + 1] = _v
		end
		for _result in values().next do
			if _result.done then
				break
			end
			local _exp = target()
			local _original = index
			index += 1
			_exp[_original + 1] = _result.value
		end
		expect(table.concat(events, ",")).to.equal("start,target,target")
		expect(index).to.equal(2)
		expect(table.concat(writes, ",")).to.equal("5,6")
	end
end
return {
	test = test,
}
-- CASE 82
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local calls = 0
		local iterator = (function()
			calls += 1
			if calls <= 2 then
				return calls, calls * 10
			end
			return 
		end)
		local iterators = { iterator }
		local rows = {}
		local index = 0
		-- ▼ Array.pop ▼
		local _length = #iterators
		local _result = iterators[_length]
		iterators[_length] = nil
		-- ▲ Array.pop ▲
		local _iterFunc = _result
		while true do
			local _v = { _iterFunc() }
			if _v[1] == nil then
				break
			end
			local _original = index
			index += 1
			rows[_original + 1] = _v
		end
		expect(#iterators).to.equal(0)
		expect(index).to.equal(2)
		expect(rows[1][2]).to.equal(10)
		expect(rows[2][2]).to.equal(20)
	end
end
return {
	test = test,
}
-- CASE 102
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local calls = 0
		local iterator = (function()
			calls += 1
			if calls == 1 then
				return 1, { 2 }, {
					value = 3,
				}
			end
			return 
		end)
		local target = {
			value = 0,
		}
		local a = 0
		local b = 0
		for _binding, _binding_1, _binding_2 in iterator do
			target.value = _binding
			a = _binding_1[1]
			b = _binding_2.value
			expect(target.value).to.equal(1)
			expect(a).to.equal(2)
			expect(b).to.equal(3)
		end
		expect(calls).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 122
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local calls = 0
		local iterator = (function()
			calls += 1
			return if calls <= 2 then calls else nil
		end)
		local seen = {}
		for value in iterator do
			table.insert(seen, value)
		end
		expect(table.concat(seen, ",")).to.equal("1,2")
		expect(calls).to.equal(3)
		local tupleCalls = 0
		local _iterFunc = (function()
			tupleCalls += 1
			if tupleCalls == 1 then
				return 4, 5
			end
			return 
		end)
		while true do
			local tuple = { _iterFunc() }
			if tuple[1] == nil then
				break
			end
			expect(table.concat(tuple, ",")).to.equal("4,5")
		end
		expect(tupleCalls).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 148
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3 }
		local iterations = 0
		while true do
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			if not (_result ~= nil) then
				break
			end
			iterations += 1
		end
		expect(iterations).to.equal(3)
		expect(#values).to.equal(0)
		local increments = 0
		do
			local _shouldIncrement = false
			while true do
				if _shouldIncrement then
					increments += 1
				else
					_shouldIncrement = true
				end
				if increments == 2 then
					break
				end
			end
		end
		expect(increments).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 166
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local set = {
			[10] = true,
		}
		local _key
		_key = next(set, _key)
		local _done = _key == nil
		expect(set[10] ~= nil).to.equal(true)
		-- ▼ ReadonlySet.size ▼
		local _size = 0
		for _ in set do
			_size += 1
		end
		-- ▲ ReadonlySet.size ▲
		expect(_size).to.equal(1)
		local calls = 0
		local function numbers()
			return TS.generator(function()
				calls += 1
				coroutine.yield(1)
				calls += 1
				coroutine.yield(2)
			end)
		end
		local _binding = numbers()
		local _next = _binding.next
		local _result = _next()
		local _done_1 = _result.done
		local _value
		if not _done_1 then
			local _result_1 = _next()
			_done_1 = _result_1.done
			_value = if _done_1 then nil else _result_1.value
		end
		local second = _value
		expect(second).to.equal(2)
		expect(calls).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 184
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local Mixed
		do
			local _inverse = {}
			Mixed = setmetatable({}, {
				__index = _inverse,
			})
			Mixed.Text = "text"
			Mixed.Number = 1
			_inverse[1] = "Number"
		end
		expect(Mixed.Text).to.equal("text")
		expect(Mixed.Number).to.equal(1)
		expect(Mixed[1]).to.equal("Number")
		local values = { 1, 2 }
		table.clear(values)
		expect(#values).to.equal(0)
		table.clear(values)
		expect(nil).to.equal(nil)
	end
end
return {
	test = test,
}
-- CASE 199
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local Base
		do
			Base = setmetatable({}, {
				__tostring = function()
					return "Base"
				end,
			})
			Base.__index = Base
			function Base.new(...)
				local self = setmetatable({}, Base)
				return self:constructor(...) or self
			end
			function Base:constructor(value)
				self.value = value
			end
			function Base:read(extra)
				return self.value + extra
			end
		end
		local Derived
		do
			local super = Base
			Derived = setmetatable({}, {
				__tostring = function()
					return "Derived"
				end,
				__index = super,
			})
			Derived.__index = Derived
			function Derived.new(...)
				local self = setmetatable({}, Derived)
				return self:constructor(...) or self
			end
			function Derived:constructor(...)
				super.constructor(self, ...)
			end
			function Derived:read(extra)
				local _result = super.read
				if _result ~= nil then
					_result = _result(self, extra)
				end
				local _condition = _result
				if _condition == nil then
					_condition = 0
				end
				return _condition
			end
		end
		expect(Derived.new(10):read(2)).to.equal(12)
	end
end
return {
	test = test,
}
-- CASE 214
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3 }
		local function read(enabled)
			if enabled then
				return 0
			else
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				if _result == 3 then
					-- ▼ Array.pop ▼
					local _length_1 = #values
					local _result_1 = values[_length_1]
					values[_length_1] = nil
					-- ▲ Array.pop ▲
					return _result_1
				end
			end
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			return _result
		end
		expect(read(true)).to.equal(0)
		expect(table.concat(values, ",")).to.equal("1,2,3")
		expect(read(false)).to.equal(2)
		expect(table.concat(values, ",")).to.equal("1")
		expect(read(false)).to.equal(nil)
		expect(#values).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 233
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3, 4 }
		local failure = {
			message = "failed",
		}
		local failures = { failure }
		local remaining = {}
		local function read(enabled)
			local _exitType, _returns = TS.try(function()
				if enabled then
					-- ▼ Array.pop ▼
					local _length = #values
					local _result = values[_length]
					values[_length] = nil
					-- ▲ Array.pop ▲
					-- ▼ Array.pop ▼
					local _length_1 = #values
					local _result_1 = values[_length_1]
					values[_length_1] = nil
					-- ▲ Array.pop ▲
					return TS.TRY_RETURN, table.pack(_result, _result_1)
				end
				-- ▼ Array.pop ▼
				local _length = #failures
				local _result = failures[_length]
				failures[_length] = nil
				-- ▲ Array.pop ▲
				error(_result)
			end, function(error)
				expect(error).to.equal(failure)
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				return TS.TRY_RETURN, table.pack(0, _result)
			end, function()
				table.insert(remaining, #values)
			end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
		end
		local first = { read(true) }
		expect(first[1]).to.equal(4)
		expect(first[2]).to.equal(3)
		expect(#failures).to.equal(1)
		local second = { read(false) }
		expect(second[1]).to.equal(0)
		expect(second[2]).to.equal(2)
		expect(#failures).to.equal(0)
		expect(table.concat(remaining, ",")).to.equal("2,1")
		expect(table.concat(values, ",")).to.equal("1")
	end
end
return {
	test = test,
}
-- CASE 264
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3, 4 }
		local function discard(enabled)
			if enabled then
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
			else
				table.remove(values, 1)
			end
		end
		discard(true)
		expect(table.concat(values, ",")).to.equal("1,2,3")
		discard(false)
		expect(table.concat(values, ",")).to.equal("2,3")
	end
end
return {
	test = test,
}
-- CASE 276
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 3 }
		local index = 0
		local seen = {}
		do
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			index = _result
			local _shouldIncrement = false
			while true do
				if _shouldIncrement then
					index -= 1
				else
					_shouldIncrement = true
				end
				if not (index > 0) then
					break
				end
				expect(#values).to.equal(1)
				table.insert(seen, index)
			end
		end
		expect(table.concat(seen, ",")).to.equal("3,2,1")
		expect(index).to.equal(0)
		expect(values[1]).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 290
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3 }
		local Example
		do
			Example = setmetatable({}, {
				__tostring = function()
					return "Example"
				end,
			})
			Example.__index = Example
			function Example.new(...)
				local self = setmetatable({}, Example)
				return self:constructor(...) or self
			end
			function Example:constructor(other)
				if other == nil then
					-- ▼ Array.pop ▼
					local _length = #values
					local _result = values[_length]
					values[_length] = nil
					-- ▲ Array.pop ▲
					other = _result
				end
				self.other = other
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				self.value = _result
			end
		end
		expect(#values).to.equal(3)
		local first = Example.new(10)
		expect(first.other).to.equal(10)
		expect(first.value).to.equal(3)
		local second = Example.new()
		expect(second.other).to.equal(2)
		expect(second.value).to.equal(1)
		expect(#values).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 307
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local first = { 1, 2 }
		local second = { 3, 4 }
		local function run(values, enabled)
			local _result = values
			if _result ~= nil then
				local _arg0 = function()
					local _result_1
					if enabled then
						-- ▼ Array.pop ▼
						local _length = #first
						local _result_2 = first[_length]
						first[_length] = nil
						-- ▲ Array.pop ▲
						_result_1 = _result_2
					else
						-- ▼ Array.pop ▼
						local _length = #second
						local _result_2 = second[_length]
						second[_length] = nil
						-- ▲ Array.pop ▲
						_result_1 = _result_2
					end
					return _result_1
				end
				-- ▼ ReadonlyArray.map ▼
				local _newValue = table.create(#_result)
				for _k, _v in _result do
					_newValue[_k] = _arg0(_v, _k - 1, _result)
				end
				-- ▲ ReadonlyArray.map ▲
				_result = _newValue
			end
			return _result
		end
		expect(run(nil, true)).to.equal(nil)
		expect(#first).to.equal(2)
		expect(#second).to.equal(2)
		local a = run({ 0, 0 }, true)
		expect(a[1]).to.equal(2)
		expect(a[2]).to.equal(1)
		expect(#second).to.equal(2)
		local b = run({ 0, 0 }, false)
		expect(b[1]).to.equal(4)
		expect(b[2]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 326
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3 }
		local function read(_param)
			local value = _param.value
			if value == nil then
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				value = _result
			end
			local _rest = {}
			for _key, _value in _param do
				if _key ~= "value" then
					_rest[_key] = _value
				end
			end
			local rest = _rest
			return { value, rest.other }
		end
		local first = read({
			other = 4,
		})
		expect(first[1]).to.equal(3)
		expect(first[2]).to.equal(4)
		local second = read({
			value = 5,
			other = 6,
		})
		expect(second[1]).to.equal(5)
		expect(second[2]).to.equal(6)
		expect(#values).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 341
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3 }
		local seen = {}
		local checks = 0
		local increments = 0
		do
			local _shouldIncrement = false
			while true do
				if _shouldIncrement then
					increments += 1
				else
					_shouldIncrement = true
				end
				checks += 1
				local _condition = checks < 4
				if _condition then
					-- ▼ Array.pop ▼
					local _length = #values
					local _result = values[_length]
					values[_length] = nil
					-- ▲ Array.pop ▲
					_condition = _result ~= nil
				end
				if not _condition then
					break
				end
				if checks == 2 then
					continue
				end
				table.insert(seen, checks)
			end
		end
		expect(checks).to.equal(4)
		expect(increments).to.equal(3)
		expect(#values).to.equal(0)
		expect(#seen).to.equal(2)
		expect(seen[1]).to.equal(1)
		expect(seen[2]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 361
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3, 4 }
		local a = 0
		local b = 0
		local array = {}
		local _binding = array
		local _binding_1 = _binding[1]
		if _binding_1 == nil then
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			_binding_1 = { _result }
		end
		a = _binding_1[1]
		local _binding_2 = _binding[2]
		if _binding_2 == nil then
			local _object = {}
			local _left = "value"
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			_object[_left] = _result
			_binding_2 = _object
		end
		b = _binding_2.value
		expect(a).to.equal(4)
		expect(b).to.equal(3)
		local object = {}
		local _binding_3 = object
		local _binding_4 = _binding_3.array
		if _binding_4 == nil then
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			_binding_4 = { _result }
		end
		a = _binding_4[1]
		local _binding_5 = _binding_3.object
		if _binding_5 == nil then
			local _object = {}
			local _left = "value"
			-- ▼ Array.pop ▼
			local _length = #values
			local _result = values[_length]
			values[_length] = nil
			-- ▲ Array.pop ▲
			_object[_left] = _result
			_binding_5 = _object
		end
		b = _binding_5.value
		expect(a).to.equal(2)
		expect(b).to.equal(1)
		expect(#values).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 377
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3, 4, 5, 6 }
		local function readArray(_param)
			local _binding = _param[1]
			if _binding == nil then
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				_binding = { _result }
			end
			local a = _binding[1]
			local _binding_1 = _param[2]
			if _binding_1 == nil then
				local _object = {}
				local _left = "value"
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				_object[_left] = _result
				_binding_1 = _object
			end
			local b = _binding_1.value
			return a + b
		end
		local function readObject(_param)
			local _binding = _param.array
			if _binding == nil then
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				_binding = { _result }
			end
			local a = _binding[1]
			return a
		end
		local function readRest(a, _param, _param_1)
			if a == nil then
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				a = _result
			end
			if _param == nil then
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				_param = { _result }
			end
			local b = _param[1]
			if _param_1 == nil then
				local _object = {}
				local _left = "value"
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				_object[_left] = _result
				_param_1 = _object
			end
			local c = _param_1.value
			return a + b + c
		end
		expect(readArray({})).to.equal(11)
		expect(readObject({})).to.equal(4)
		expect(readRest()).to.equal(6)
		expect(#values).to.equal(0)
		expect(readArray({ { 10 }, {
			value = 20,
		} })).to.equal(30)
		expect(readObject({
			array = { 30 },
		})).to.equal(30)
		expect(readRest(10, { 20 }, {
			value = 30,
		})).to.equal(60)
	end
end
return {
	test = test,
}
-- CASE 407
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3, 4 }
		local function arrays()
			return TS.generator(function()
				coroutine.yield({})
				coroutine.yield({ 10 })
				coroutine.yield({})
			end)
		end
		local function objects()
			return TS.generator(function()
				coroutine.yield({})
				coroutine.yield({
					value = 20,
				})
				coroutine.yield({})
			end)
		end
		local value = 0
		local seen = {}
		for _result in arrays().next do
			if _result.done then
				break
			end
			local _binding = _result.value
			local _binding_1 = _binding[1]
			if _binding_1 == nil then
				-- ▼ Array.pop ▼
				local _length = #values
				local _result_1 = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				_binding_1 = _result_1
			end
			value = _binding_1
			table.insert(seen, value)
		end
		for _result in objects().next do
			if _result.done then
				break
			end
			local _binding = _result.value
			local _binding_1 = _binding.value
			if _binding_1 == nil then
				-- ▼ Array.pop ▼
				local _length = #values
				local _result_1 = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				_binding_1 = _result_1
			end
			value = _binding_1
			table.insert(seen, value)
		end
		expect(table.concat(seen, ",")).to.equal("4,10,3,2,20,1")
		expect(#values).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 432
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3, 4 }
		local arrays = { {}, { 10 }, {} }
		local objects = { {}, {
			value = 20,
		}, {} }
		local value = 0
		local seen = {}
		for _, _binding in arrays do
			local _binding_1 = _binding[1]
			if _binding_1 == nil then
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				_binding_1 = _result
			end
			value = _binding_1
			table.insert(seen, value)
		end
		for _, _binding in objects do
			local _binding_1 = _binding.value
			if _binding_1 == nil then
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				_binding_1 = _result
			end
			value = _binding_1
			table.insert(seen, value)
		end
		expect(table.concat(seen, ",")).to.equal("4,10,3,2,20,1")
		expect(#values).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 449
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local calls = 0
		local iterator = (function()
			calls += 1
			if calls == 1 then
				return 1, nil, nil
			end
			if calls == 2 then
				return 2, { 3 }, {
					value = 4,
				}
			end
			return 
		end)
		local defaults = 0
		local seen = {}
		for _, _binding, _binding_1 in iterator do
			if _binding == nil then
				defaults += 1
				_binding = { defaults }
			end
			local a = _binding[1]
			if _binding_1 == nil then
				local _object = {}
				local _left = "value"
				defaults += 1
				_object[_left] = defaults
				_binding_1 = _object
			end
			local b = _binding_1.value
			-- ▼ Array.push ▼
			table.insert(seen, a)
			table.insert(seen, b)
			-- ▲ Array.push ▲
		end
		expect(table.concat(seen, ",")).to.equal("1,2,3,4")
		expect(defaults).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 472
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local calls = 0
		local iterator = (function()
			calls += 1
			if calls <= 2 then
				return calls, nil
			end
			return 
		end)
		local reads = {}
		for key, _binding in iterator do
			local value
			if _binding == nil then
				_binding = {
					value = key,
					read = function()
						return value
					end,
				}
			end
			value = _binding.value
			local read = _binding.read
			table.insert(reads, read)
		end
		expect(reads[1]()).to.equal(1)
		expect(reads[2]()).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 490
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local value = "old"
		for _, _binding in string.gmatch("a", "(.)") do
			if _binding == nil then
				_binding = `{value}!`
			end
			value = _binding
		end
		expect(value).to.equal("old!")
	end
end
return {
	test = test,
}
-- CASE 496
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local first = { "old" }
		local second = { "unchanged", "other" }
		local target = first
		local index = 0
		local defaults = 0
		local function fallback()
			defaults += 1
			target = second
			return index
		end
		for _, _binding in string.gmatch("a", "(.)") do
			local _original = index
			index += 1
			local _exp = target
			if _binding == nil then
				_binding = fallback()
			end
			_exp[_original + 1] = _binding
		end
		for _, _binding in string.gmatch("bc", "(.)(.)") do
			local _original = index
			index += 1
			local _exp = target
			if _binding == nil then
				_binding = fallback()
			end
			_exp[_original + 1] = _binding
		end
		expect(first[1]).to.equal(1)
		expect(table.concat(second, ",")).to.equal("unchanged,c")
		expect(index).to.equal(2)
		expect(defaults).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 517
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local values = { 1, 2, 3 }
		local count = 0
		local iterator = (function()
			count += 1
			if count <= 2 then
				return count, nil, nil, nil
			end
			return 
		end)
		local a = 0
		local b = 0
		local c = 0
		for _, _binding, _binding_1, _binding_2 in iterator do
			if _binding == nil then
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				local _condition = _result
				if _condition == nil then
					_condition = 10
				end
				_binding = _condition
			end
			a = _binding
			if _binding_1 == nil then
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				local _condition = _result
				if _condition == nil then
					_condition = 20
				end
				_binding_1 = { _condition }
			end
			b = _binding_1[1]
			if _binding_2 == nil then
				local _object = {}
				local _left = "value"
				-- ▼ Array.pop ▼
				local _length = #values
				local _result = values[_length]
				values[_length] = nil
				-- ▲ Array.pop ▲
				local _condition = _result
				if _condition == nil then
					_condition = 30
				end
				_object[_left] = _condition
				_binding_2 = _object
			end
			c = _binding_2.value
			if count == 1 then
				expect(a).to.equal(3)
				expect(b).to.equal(2)
				expect(c).to.equal(1)
			else
				expect(a).to.equal(10)
				expect(b).to.equal(20)
				expect(c).to.equal(30)
			end
		end
		expect(count).to.equal(3)
		expect(#values).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 551
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local calls = 0
		local iterator = (function()
			calls += 1
			return calls
		end)
		local _value = iterator()
		local _done = _value == nil
		local _value_1
		if not _done then
			local _value_2 = iterator()
			_done = _value_2 == nil
			_value_1 = _value_2
		end
		local second = _value_1
		expect(second).to.equal(2)
		expect(calls).to.equal(2)
		local tupleIterator = (function()
			calls += 1
			return calls, 10
		end)
		local _value_2 = tupleIterator()
		local _done_1 = _value_2 == nil
		local _value_3
		if not _done_1 then
			local _value_4 = { tupleIterator() }
			_done_1 = _value_4[1] == nil
			_value_3 = if _done_1 then nil else _value_4
		end
		local _binding = _value_3
		local fourth = _binding[1]
		local value = _binding[2]
		expect(fourth).to.equal(4)
		expect(value).to.equal(10)
		expect(calls).to.equal(4)
		local _binding_1 = "abc"
		local _matcher = string.gmatch(_binding_1, utf8.charpattern)
		_matcher()
		local character = _matcher()
		expect(character).to.equal("b")
		local values = { 1, 2 }
		-- ▼ Array.pop ▼
		local _length = #values
		local _result = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		expect(nil).to.equal(nil)
		expect(#values).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 571
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exportedValue = TS.import(script, game:GetService("ServerScriptService"), "helpers", "util", "prereqs", "exportedValue")
local function test()
	do
		local function numbers()
			return TS.generator(function()
				coroutine.yield(1)
				coroutine.yield(2)
			end)
		end
		local value = 0
		local seen = {}
		for _result in numbers().next do
			if _result.done then
				break
			end
			value = _result.value
			table.insert(seen, value)
		end
		expect(table.concat(seen, ",")).to.equal("1,2")
		local entry = { "", 0 }
		for _k, _v in {
			key = 10,
		} do
			entry = { _k, _v }
			expect(entry[1]).to.equal("key")
			expect(entry[2]).to.equal(10)
		end
		expect(entry[1]).to.equal("key")
		expect(entry[2]).to.equal(10)
	end
end
return {
	test = test,
}
