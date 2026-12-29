-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local calls = 0
		local function value()
			calls += 1
			return 42
		end
		value()
		local _ = {}
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 20
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local value = 0
		local function read()
			return { {
				value = 42,
			} }
		end
		local _binding = read()
		local _binding_1 = _binding[1]
		value = _binding_1.value
		expect(value).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 29
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		for _, length in { 0, 1, 2, 3, 5 } do
			local calls = 0
			local iterator = (function()
				calls += 1
				assert(calls <= length + 1, "advanced after exhaustion")
				return if calls <= length then calls else nil
			end)
			local _value = iterator()
			local _done = _value == nil
			local first = _value
			if first == nil then
				first = 10
			end
			local _value_1
			if not _done then
				local _value_2 = iterator()
				_done = _value_2 == nil
				_value_1 = _value_2
			end
			local second = _value_1
			if second == nil then
				second = 20
			end
			if not _done then
				local _value_2 = iterator()
				_done = _value_2 == nil
			end
			local _rest = {}
			if not _done then
				local _length = 0
				while true do
					local _value_2 = iterator()
					if _value_2 == nil then
						break
					end
					_length += 1
					_rest[_length] = _value_2
				end
			end
			local rest = _rest
			expect(first).to.equal(if length >= 1 then 1 else 10)
			expect(second).to.equal(if length >= 2 then 2 else 20)
			expect(table.concat(rest, ",")).to.equal(if length == 5 then "4,5" else "")
			expect(calls).to.equal(length + 1)
		end
	end
end
return {
	test = test,
}
-- CASE 47
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local calls = 0
		local iterator = (function()
			calls += 1
			assert(calls == 1, "advanced after exhaustion")
			return nil
		end)
		local _value = iterator()
		local _done = _value == nil
		if not _done then
			local _value_1 = iterator()
			_done = _value_1 == nil
		end
		local _value_1
		if not _done then
			local _value_2 = iterator()
			_done = _value_2 == nil
			_value_1 = _value_2
		end
		local value = _value_1
		if value == nil then
			value = 42
		end
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value_2 = iterator()
				if _value_2 == nil then
					break
				end
				_length += 1
				_rest[_length] = _value_2
			end
		end
		local rest = _rest
		expect(value).to.equal(42)
		expect(#rest).to.equal(0)
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 62
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local events = {}
		local target = {
			first = 0,
			second = 0,
			rest = {},
		}
		local calls = 0
		local iterator = (function()
			table.insert(events, "next")
			calls += 1
			assert(calls == 1, "advanced after exhaustion")
			return nil
		end)
		local function getTarget(name)
			table.insert(events, name)
			return target
		end
		local function initialize(name)
			table.insert(events, `default:{name}`)
			return 42
		end
		local _binding = iterator
		local _exp = getTarget("first")
		local _value = _binding()
		local _done = _value == nil
		local _binding_1 = _value
		if _binding_1 == nil then
			_binding_1 = initialize("first")
		end
		_exp.first = _binding_1
		if not _done then
			local _value_1 = _binding()
			_done = _value_1 == nil
		end
		local _exp_1 = getTarget("second")
		local _value_1
		if not _done then
			local _value_2 = _binding()
			_done = _value_2 == nil
			_value_1 = _value_2
		end
		local _binding_2 = _value_1
		if _binding_2 == nil then
			_binding_2 = initialize("second")
		end
		_exp_1.second = _binding_2
		local _exp_2 = getTarget("rest")
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value_2 = _binding()
				if _value_2 == nil then
					break
				end
				_length += 1
				_rest[_length] = _value_2
			end
		end
		_exp_2.rest = _rest
		expect(table.concat(events, ",")).to.equal("first,next,default:first,second,default:second,rest")
		expect(target.first).to.equal(42)
		expect(target.second).to.equal(42)
		expect(#target.rest).to.equal(0)
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 95
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		for _, length in { 0, 1, 2, 3, 5 } do
			local calls = 0
			local iterator = (function()
				calls += 1
				assert(calls <= length + 1, "advanced after exhaustion")
				return if calls <= length then calls else nil, 99
			end)
			local _value = { iterator() }
			local _done = _value[1] == nil
			local first = if _done then nil else _value
			if first == nil then
				first = { makePair(10, 11) }
			end
			local _value_1
			if not _done then
				local _value_2 = { iterator() }
				_done = _value_2[1] == nil
				_value_1 = if _done then nil else _value_2
			end
			local second = _value_1
			if second == nil then
				second = { makePair(20, 21) }
			end
			if not _done then
				local _value_2 = iterator()
				_done = _value_2 == nil
			end
			local _rest = {}
			if not _done then
				local _length = 0
				while true do
					local _value_2 = { iterator() }
					if _value_2[1] == nil then
						break
					end
					_length += 1
					_rest[_length] = _value_2
				end
			end
			local rest = _rest
			expect(first[1]).to.equal(if length >= 1 then 1 else 10)
			expect(first[2]).to.equal(if length >= 1 then 99 else 11)
			expect(second[1]).to.equal(if length >= 2 then 2 else 20)
			expect(#rest).to.equal(if length == 5 then 2 else 0)
			expect(calls).to.equal(length + 1)
		end
	end
end
return {
	test = test,
}
-- CASE 114
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local calls = 0
		local iterator = (function()
			calls += 1
			assert(calls == 1, "advanced after exhaustion")
			return nil, 99
		end)
		local value
		local rest
		local _binding = iterator
		local _value = _binding()
		local _done = _value == nil
		local _value_1
		if not _done then
			local _value_2 = { _binding() }
			_done = _value_2[1] == nil
			_value_1 = if _done then nil else _value_2
		end
		local _binding_1 = _value_1
		if _binding_1 == nil then
			_binding_1 = { makePair(42, 43) }
		end
		value = _binding_1
		if not _done then
			local _value_2 = _binding()
			_done = _value_2 == nil
		end
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value_2 = { _binding() }
				if _value_2[1] == nil then
					break
				end
				_length += 1
				_rest[_length] = _value_2
			end
		end
		rest = _rest
		expect(value[1]).to.equal(42)
		expect(value[2]).to.equal(43)
		expect(#rest).to.equal(0)
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 132
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local calls = 0
		local iterator = (function()
			calls += 1
			return if calls <= 4 then calls else nil
		end)
		local _value = iterator()
		local _done = _value == nil
		local first = _value
		if not _done then
			local _value_1 = iterator()
			_done = _value_1 == nil
		end
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value_1 = iterator()
				if _value_1 == nil then
					break
				end
				_length += 1
				_rest[_length] = _value_1
			end
		end
		local rest = _rest
		expect(first).to.equal(1)
		expect(table.concat(rest, ",")).to.equal("3,4")
		expect(calls).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 145
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local calls = 0
		local iterator
		iterator = (function()
			calls += 1
			iterator = (function()
				error("replacement iterator must not be called")
			end)
			return if calls <= 3 then calls else nil
		end)
		local _binding = iterator
		local _value = _binding()
		local _done = _value == nil
		local first = _value
		local _value_1
		if not _done then
			local _value_2 = _binding()
			_done = _value_2 == nil
			_value_1 = _value_2
		end
		local second = _value_1
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value_2 = _binding()
				if _value_2 == nil then
					break
				end
				_length += 1
				_rest[_length] = _value_2
			end
		end
		local rest = _rest
		expect(first).to.equal(1)
		expect(second).to.equal(2)
		expect(table.concat(rest, ",")).to.equal("3")
		expect(calls).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 164
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local calls = 0
		local original = (function()
			calls += 1
			return if calls <= 3 then calls else nil, nil
		end)
		local replacement = (function()
			error("replacement iterator must not be called")
		end)
		local iterator = original
		local _binding = iterator
		local _value = { _binding() }
		local _done = _value[1] == nil
		local _binding_1 = if _done then nil else _value
		local first = _binding_1[1]
		local value = _binding_1[2]
		if value == nil then
			iterator = replacement
			local _ = iterator
			value = 99
		end
		local _value_1
		if not _done then
			local _value_2 = { _binding() }
			_done = _value_2[1] == nil
			_value_1 = if _done then nil else _value_2
		end
		local second = _value_1
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value_2 = { _binding() }
				if _value_2[1] == nil then
					break
				end
				_length += 1
				_rest[_length] = _value_2
			end
		end
		local rest = _rest
		expect(first).to.equal(1)
		expect(value).to.equal(99)
		expect(second[1]).to.equal(2)
		expect(rest[1][1]).to.equal(3)
		expect(#rest).to.equal(1)
		expect(calls).to.equal(4)
		expect(iterator).to.equal(replacement)
	end
end
return {
	test = test,
}
-- CASE 186
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local calls = 0
		local events = {}
		local original = {}
		local replacement = {}
		local target = original
		local iterator = (function()
			table.insert(events, "next")
			target = replacement
			calls += 1
			return if calls <= 2 then calls else nil
		end)
		local function key()
			table.insert(events, "key")
			return 0
		end
		local _binding = iterator
		local _exp = target
		local _index = key() + 1
		local _rest = {}
		local _length = 0
		while true do
			local _value = _binding()
			if _value == nil then
				break
			end
			_length += 1
			_rest[_length] = _value
		end
		_exp[_index] = _rest
		expect(table.concat(events, ",")).to.equal("key,next,next,next")
		expect(table.concat(original[1], ",")).to.equal("1,2")
		expect(#replacement).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 209
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = string.gmatch("a,b,c,d", "[^,]+")
		local _value = { _binding() }
		local _done = _value[1] == nil
		local _binding_1 = if _done then nil else _value
		local first = _binding_1[1]
		if not _done then
			local _value_1 = _binding()
			_done = _value_1 == nil
		end
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value_1 = { _binding() }
				if _value_1[1] == nil then
					break
				end
				_length += 1
				_rest[_length] = _value_1
			end
		end
		local rest = _rest
		expect(first).to.equal("a")
		expect(#rest).to.equal(2)
		expect(rest[1][1]).to.equal("c")
		expect(rest[2][1]).to.equal("d")
		local head
		local tail
		local _binding_2 = string.gmatch("e,f,g", "[^,]+")
		local _value_1 = { _binding_2() }
		local _done_1 = _value_1[1] == nil
		head = if _done_1 then nil else _value_1
		local _rest_1 = {}
		if not _done_1 then
			local _length = 0
			while true do
				local _value_2 = { _binding_2() }
				if _value_2[1] == nil then
					break
				end
				_length += 1
				_rest_1[_length] = _value_2
			end
		end
		tail = _rest_1
		expect(head[1]).to.equal("e")
		expect(#tail).to.equal(2)
		expect(tail[1][1]).to.equal("f")
		expect(tail[2][1]).to.equal("g")
	end
end
return {
	test = test,
}
-- CASE 227
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local values = { false, 0 }
		local calls = 0
		local iterator = (function()
			calls += 1
			assert(calls <= 3, "iterator was called after its first return became nil")
			return if calls <= 2 then values[calls] else nil, calls * 10
		end)
		local _value = { iterator() }
		local _done = _value[1] == nil
		local first = if _done then nil else _value
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value_1 = { iterator() }
				if _value_1[1] == nil then
					break
				end
				_length += 1
				_rest[_length] = _value_1
			end
		end
		local rest = _rest
		expect(first[1]).to.equal(false)
		expect(#rest).to.equal(1)
		expect(rest[1][1]).to.equal(0)
		expect(rest[1][2]).to.equal(20)
		expect(calls).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 245
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a, b = 1, 2
		expect(a).to.equal(1)
		expect(b).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 251
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = { 1, 2, 3 }
		local a = _binding[1]
		local b = table.move(_binding, 2, #_binding, 1, {})
		expect(a).to.equal(1)
		expect(b[1]).to.equal(2)
		expect(b[2]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 258
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding, _binding_1 = { 7, 2 }, { 8, 9 }
		local a = _binding[1]
		local b = _binding[2]
		local c = _binding_1[1]
		local d = _binding_1[2]
		expect(a).to.equal(7)
		expect(b).to.equal(2)
		expect(c).to.equal(8)
		expect(d).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 269
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a = {
			b = 1,
			c = 2,
			d = 3,
		}
		local b = a.b
		local c = a.c
		local d = a.d
		expect(b).to.equal(1)
		expect(c).to.equal(2)
		expect(d).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 281
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local calls = 0
		local function receiver()
			calls += 1
			return {
				value = calls,
			}
		end
		local alias = receiver().value
		expect(alias).to.equal(1)
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 293
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		for _, input in { {
			value = nil,
		}, {
			value = 0,
		}, {
			value = 42,
		} } do
			local initial = input.value
			local events = {}
			local source = {
				value = initial,
			}
			local function receiver()
				table.insert(events, "receiver")
				return source
			end
			local function fallback()
				table.insert(events, "fallback")
				source = {
					value = 99,
				}
				return 7
			end
			local value = receiver().value
			if value == nil then
				value = fallback()
			end
			expect(value).to.equal(if initial == nil then 7 else initial)
			expect(table.concat(events, ",")).to.equal(if initial == nil then "receiver,fallback" else "receiver")
			expect(source.value).to.equal(if initial == nil then 99 else initial)
		end
	end
end
return {
	test = test,
}
-- CASE 315
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local key = 0
		local function receiver()
			expect(key).to.equal(0)
			return { 42 }
		end
		local _binding = receiver()
		local _original = key
		key += 1
		local _key = _original
		local value = _binding[_key + 1]
		expect(value).to.equal(42)
		expect(key).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 327
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local calls = 0
		local function receiver()
			calls += 1
			return {
				value = calls,
			}
		end
		local alias
		alias = receiver().value
		expect(alias).to.equal(1)
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 340
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		for _, input in { {
			value = nil,
		}, {
			value = 0,
		}, {
			value = 42,
		} } do
			local events = {}
			local function receiver()
				table.insert(events, "receiver")
				return input
			end
			local function fallback()
				table.insert(events, "fallback")
				return 7
			end
			local value
			value = receiver().value
			if value == nil then
				value = fallback()
			end
			expect(value).to.equal(if input.value == nil then 7 else input.value)
			expect(table.concat(events, ",")).to.equal(if input.value == nil then "receiver,fallback" else "receiver")
			table.clear(events)
			local alias
			alias = receiver().value
			if alias == nil then
				alias = fallback()
			end
			expect(alias).to.equal(if input.value == nil then 7 else input.value)
			expect(table.concat(events, ",")).to.equal(if input.value == nil then "receiver,fallback" else "receiver")
		end
	end
end
return {
	test = test,
}
-- CASE 365
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		for _, input in { {
			value = nil,
		}, {
			value = 0,
		}, {
			value = 42,
		} } do
			local source = {
				value = input.value,
				other = 1,
			}
			local fallbackCalls = 0
			local function fallback()
				fallbackCalls += 1
				source.other = 2
				source = {
					value = 99,
					other = 3,
				}
				return 7
			end
			local alias
			local other
			local _binding = source
			local _binding_1 = _binding.value
			if _binding_1 == nil then
				_binding_1 = fallback()
			end
			alias = _binding_1
			other = _binding.other
			expect(alias).to.equal(if input.value == nil then 7 else input.value)
			expect(other).to.equal(if input.value == nil then 2 else 1)
			expect(source.other).to.equal(if input.value == nil then 3 else 1)
			expect(fallbackCalls).to.equal(if input.value == nil then 1 else 0)
		end
	end
end
return {
	test = test,
}
-- CASE 386
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local calls = 0
		local source = {
			value = nil,
		}
		local original = source
		local function receiver()
			calls += 1
			return source
		end
		local function fallback()
			source = {
				value = 99,
			}
			return 7
		end
		local value
		local _binding = receiver()
		local _binding_1 = _binding.value
		if _binding_1 == nil then
			_binding_1 = fallback()
		end
		value = _binding_1
		local result = _binding
		expect(result).to.equal(original)
		expect(value).to.equal(7)
		expect(source.value).to.equal(99)
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 407
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local key = 0
		local function receiver()
			expect(key).to.equal(0)
			return { 42 }
		end
		local value
		local _binding = receiver()
		local _original = key
		key += 1
		local _key = _original
		value = _binding[_key + 1]
		expect(value).to.equal(42)
		expect(key).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 420
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local events = {}
		local destination = {
			value = 0,
		}
		local function receiver()
			table.insert(events, "receiver")
			return {
				value = 42,
			}
		end
		local function target()
			table.insert(events, "target")
			return destination
		end
		local _binding = receiver()
		target().value = _binding.value
		expect(destination.value).to.equal(42)
		expect(table.concat(events, ",")).to.equal("receiver,target")
	end
end
return {
	test = test,
}
-- CASE 437
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a = {
			b = 1,
			c = 2,
			d = 3,
		}
		local b = a.b
		local _rest = {}
		for _key, _value in a do
			if _key ~= "b" then
				_rest[_key] = _value
			end
		end
		local rest = _rest
		expect(b).to.equal(1)
		expect(rest.c).to.be.equal(2)
		expect(rest.d).to.be.equal(3)
	end
end
return {
	test = test,
}
-- CASE 449
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local obj = {
			a = 1,
			b = 2,
			c = 3,
		}
		local a
		local b
		local rest
		local _binding = obj
		a = _binding.a
		b = _binding.b
		local _rest = {}
		local _extracted = {
			a = true,
			b = true,
		}
		for _key, _value in _binding do
			if not _extracted[_key] then
				_rest[_key] = _value
			end
		end
		rest = _rest
		expect(a).to.equal(1)
		expect(b).to.equal(2)
		expect(rest.c).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 464
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = { 1, 2, { 1, 2 } }
		local a = _binding[1]
		local b = _binding[2]
		local _binding_1 = table.move(_binding, 3, #_binding, 1, {})
		local _binding_2 = table.move(_binding_1, 1, #_binding_1, 1, {})
		local c = _binding_2[1]
		expect(a).to.equal(1)
		expect(b).to.equal(2)
		expect(c[1]).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 471
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local foo = {
			a = 1,
			b = { 1, 2, 3, 4 },
			c = {
				d = 2,
				e = 3,
				f = 4,
			},
		}
		local a = foo.a
		local _binding = foo.b
		local e1 = _binding[1]
		local e2 = _binding[2]
		local arrRest = table.move(_binding, 3, #_binding, 1, {})
		local _binding_1 = foo.c
		local d = _binding_1.d
		local _rest = {}
		for _key, _value in _binding_1 do
			if _key ~= "d" then
				_rest[_key] = _value
			end
		end
		local rest = _rest
		expect(e1).to.be.equal(1)
		expect(e2).to.be.equal(2)
		expect(arrRest[1]).to.be.equal(3)
		expect(arrRest[2]).to.be.equal(4)
		expect(a).to.equal(1)
		expect(d).to.equal(2)
		expect(rest.e).to.equal(3)
		expect(rest.f).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 498
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a = {
			b = 1,
			c = 2,
			d = 3,
		}
		local key = "b"
		local _key = key
		local b = a[_key]
		local _rest = {}
		for _key_1, _value in a do
			if _key_1 ~= _key then
				_rest[_key_1] = _value
			end
		end
		local rest = _rest
		expect(b).to.equal(1)
		expect(rest.c).to.be.equal(2)
		expect(rest.d).to.be.equal(3)
	end
end
return {
	test = test,
}
-- CASE 511
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a = {
			b = {
				c = {
					d = 123,
				},
			},
		}
		local _binding = a.b
		local _binding_1 = _binding.c
		local d = _binding_1.d
		expect(d).to.equal(123)
	end
end
return {
	test = test,
}
-- CASE 527
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a = {
			b = {
				c = { 8, 1, 4 },
			},
		}
		local _binding = a.b
		local _binding_1 = _binding.c
		local eight = _binding_1[1]
		local one = _binding_1[2]
		local four = _binding_1[3]
		expect(eight).to.equal(8)
		expect(one).to.equal(1)
		expect(four).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 545
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local foo = {
			a = {
				b = 1,
			},
		}
		local bar = {
			a = {
				b = nil,
			},
		}
		do
			local _binding = foo.a
			local b = _binding.b
			if b == nil then
				b = 5
			end
			expect(b).to.equal(1)
		end
		do
			local _binding = bar.a
			local b = _binding.b
			if b == nil then
				b = 5
			end
			expect(b).to.equal(5)
		end
	end
end
return {
	test = test,
}
-- CASE 572
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local foo = {
			a = {
				b = 123,
			},
		}
		local _binding = foo.a
		local z = _binding.b
		expect(z).to.equal(123)
	end
end
return {
	test = test,
}
-- CASE 585
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local notok = {
			foo = true,
			bar = false,
		}
		local ok = {
			foo = nil,
			bar = true,
		}
		local _binding = ok
		local foo = _binding.foo
		if foo == nil then
			ok = notok
			foo = ok.foo
		end
		local bar = _binding.bar
		expect(ok.foo).to.equal(true)
		expect(foo).to.equal(true)
		expect(bar).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 598
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local function a()
			return { 1, 2, 3 }
		end
		local _binding = a()
		local d = _binding[1]
		local e = _binding[2]
		local f = _binding[3]
		expect(d).to.equal(1)
		expect(e).to.equal(2)
		expect(f).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 608
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local function a()
			return { 1, 2, 3 }
		end
		local _binding = a()
		local d = _binding[1]
		local e = _binding[2]
		local f = _binding[3]
		expect(d).to.equal(1)
		expect(e).to.equal(2)
		expect(f).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 618
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local function a()
			return { 1, 2, 3, 4 }
		end
		local _binding = a()
		local b = _binding[2]
		local c = _binding[4]
		expect(b).to.equal(2)
		expect(c).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 627
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local n = 1
		local obj = {
			x = 0,
		}
		local function target()
			n += 1
			return obj
		end
		n = n
		target().x = 7
		expect(n).to.equal(2)
		expect(obj.x).to.equal(7)
		local _binding = n
		n = 3
		target().x = _binding
		expect(n).to.equal(4)
		expect(obj.x).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 644
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local serial = 0
		local Item
		do
			Item = setmetatable({}, {
				__tostring = function()
					return "Item"
				end,
			})
			Item.__index = Item
			function Item.new(...)
				local self = setmetatable({}, Item)
				return self:constructor(...) or self
			end
			function Item:constructor()
				serial += 1
				self.id = serial
			end
		end
		local items = {}
		local index = 0
		local _binding = serial
		local _binding_1 = Item.new()
		index = _binding
		items[index + 1] = _binding_1
		expect(index).to.equal(0)
		expect(items[1].id).to.equal(1)
		local _binding_2 = serial
		Item.new()
		index = _binding_2
		expect(index).to.equal(1)
		expect(serial).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 661
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local value = 1
		local Item
		do
			Item = setmetatable({}, {
				__tostring = function()
					return "Item"
				end,
			})
			Item.__index = Item
			function Item.new(...)
				local self = setmetatable({}, Item)
				return self:constructor(...) or self
			end
			function Item:constructor()
				self.id = value
			end
		end
		local item
		local _binding = Item.new()
		value, item = 2, _binding
		expect(item.id).to.equal(1)
		expect(value).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 673
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a = 0
		local b = 10
		local function take()
			local _original = b
			b += 1
			return _original
		end
		local _binding = take()
		b, a = 3, _binding
		expect(b).to.equal(3)
		expect(a).to.equal(10)
		local _binding_1 = take()
		local _binding_2 = take()
		b, b = _binding_1, _binding_2
		expect(b).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 688
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local index = 0
		local items = { 10, 20 }
		local _binding = items[index + 1]
		index = 1
		items[index + 1] = _binding
		expect(table.concat(items, ",")).to.equal("10,10")
		local _binding_1 = index
		index = 0
		local _original = index
		index += 1
		items[_original + 1] = _binding_1
		expect(index).to.equal(1)
		expect(table.concat(items, ",")).to.equal("1,10")
	end
end
return {
	test = test,
}
-- CASE 700
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local n = 7
		local dest = {
			first = 0,
			second = 0,
		}
		local function change()
			n += 1
			return 9
		end
		local _binding = n
		dest.first, dest.second = _binding, change()
		expect(dest.first).to.equal(7)
		expect(dest.second).to.equal(9)
		local writes = {}
		local observed = setmetatable({}, {
			__newindex = function(_, key, value)
				n += 1
				table.insert(writes, value)
			end,
		})
		local _binding_1 = n
		observed.first, observed.second = 3, _binding_1
		expect(table.concat(writes, ",")).to.equal("3,8")
	end
end
return {
	test = test,
}
-- CASE 724
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local events = {}
		local dest = setmetatable({}, {
			__newindex = function(_, key, value)
				table.insert(events, `store {value}`)
				return #events
			end,
		})
		local function target()
			table.insert(events, "target")
			return dest
		end
		local function fallback()
			table.insert(events, "fallback")
			return 5
		end
		local function supplied()
			table.insert(events, "source")
			return nil
		end
		target().x = fallback()
		target().x = 7
		local _binding = supplied()
		local _exp = target()
		if _binding == nil then
			_binding = fallback()
		end
		_exp.x = _binding
		expect(table.concat(events, ",")).to.equal("target,fallback,store 5,target,store 7,source,target,fallback,store 5")
	end
end
return {
	test = test,
}
-- CASE 749
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a = 1
		local b = 2
		a, b = if b == nil then 4 else b, if a == nil then 5 else a
		expect(a).to.equal(2)
		expect(b).to.equal(1)
		a = 6
		b = a
		expect(b).to.equal(6)
		local _binding = a
		local _binding_1 = { 3 }
		a = _binding_1[1]
		b = _binding
		expect(a).to.equal(3)
		expect(b).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 764
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local n = 0
		local function nextValue()
			n += 1
			return n
		end
		local x
		nextValue()
		x = 7
		expect(x).to.equal(7)
		expect(n).to.equal(1)
		nextValue()
		expect(n).to.equal(2)
		x = nil
		expect(x).to.equal(nil)
	end
end
return {
	test = test,
}
-- CASE 782
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local value = 1
		local observed = 0
		local obj = setmetatable({}, {
			__newindex = function()
				observed = value
			end,
		})
		obj.x = 3
		value = 4
		expect(observed).to.equal(1)
		expect(value).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 796
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local n = 0
		local items = { 0, 0 }
		local function last()
			n = 1
			return 3
		end
		local _binding = n
		last()
		n = _binding
		items[n + 1] = 2
		expect(n).to.equal(0)
		expect(items[1]).to.equal(2)
		n = 1
		local _binding_1 = nil
		if _binding_1 == nil then
			_binding_1 = 4
		end
		items[n + 1] = _binding_1
		expect(items[2]).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 812
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local index = 0
		local items = { 0, 0 }
		local function values()
			return 1, 2, 3
		end
		local _binding, _, _binding_1 = values()
		index = _binding
		items[index + 1] = _binding_1
		expect(table.concat(items, ",")).to.equal("0,3")
	end
end
return {
	test = test,
}
-- CASE 823
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local index = 0
		local items = { 0, 0 }
		index = 1
		items[index + 1] = 2
		local _binding = { 0 }
		index = _binding[1]
		items[index + 1] = 3
		expect(table.concat(items, ",")).to.equal("3,2")
	end
end
return {
	test = test,
}
-- CASE 831
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local x
		local y
		local z
		x = 1
		y = 2
		local _binding = { 3 }
		z = _binding[1]
		expect(x).to.equal(1)
		expect(y).to.equal(2)
		expect(z).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 841
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local x
		local y
		local z
		local _binding = { 1, 2, 3, 4 }
		x = _binding[1]
		y = _binding[2]
		z = table.move(_binding, 3, #_binding, 1, {})
		expect(x).to.equal(1)
		expect(y).to.equal(2)
		expect(z[1]).to.equal(3)
		expect(z[2]).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 852
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local x
		local y
		local z
		local obj = { 1, 2, { 3 } }
		local _binding = obj
		x = _binding[1]
		y = _binding[2]
		local _binding_1 = _binding[3]
		z = _binding_1[1]
		expect(x).to.equal(1)
		expect(y).to.equal(2)
		expect(z).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 863
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local length
		-- prettier-ignore
		local _binding = {
			length = 42,
		}
		length = _binding.length
		expect(length).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 872
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local function readLength(value)
			local length = value.length
			expect(value.length).to.equal(length)
			expect(value.length).to.equal(length)
			return length
		end
		expect(readLength({
			length = 42,
		})).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 884
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local function readLength(value)
			local length = value.length
			expect(value.length).to.equal(length)
			expect(value.length).to.equal(length)
			return length
		end
		expect(readLength({
			length = 42,
			tag = "object",
		})).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 896
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local function test(obj)
			expect(obj[1]).to.equal(1)
			expect(obj[2]).to.equal(2)
			expect(obj[3][1]).to.equal(3)
		end
		local x
		local y
		local z
		local _binding = { 1, 2, { 3 } }
		x = _binding[1]
		y = _binding[2]
		local _binding_1 = _binding[3]
		z = _binding_1[1]
		test(_binding)
		expect(x).to.equal(1)
		expect(y).to.equal(2)
		expect(z).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 912
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local obj = {
			x = 0,
			y = 0,
			z = 0,
		}
		obj.x = 1
		obj.y = 2
		local _binding = { 3 }
		obj.z = _binding[1]
		expect(obj.x).to.equal(1)
		expect(obj.y).to.equal(2)
		expect(obj.z).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 924
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local notok = { true, false }
		local ok = { nil, true }
		local _binding = ok
		local foo = _binding[1]
		if foo == nil then
			ok = notok
			foo = ok[1]
		end
		local bar = _binding[2]
		expect(ok[1]).to.equal(true)
		expect(foo).to.equal(true)
		expect(bar).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 934
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local function foo()
			return { 1, 2, 3 }
		end
		local function bar()
			return { 4, 5, 6 }
		end
		expect(foo()[1]).to.equal(1)
		expect(foo()[2]).to.equal(2)
		expect(foo()[3]).to.equal(3)
		expect(bar()[1]).to.equal(4)
		expect(bar()[2]).to.equal(5)
		expect(bar()[3]).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 949
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a
		local _binding = {
			[4] = true,
		}
		local _key
		_key = next(_binding, _key)
		local _done = _key == nil
		a = _key
		expect(a).to.equal(4)
		local len
		local _binding_1 = { 1, 2, 3 }
		len = _binding_1[3]
		expect(len).to.equal(3)
		local y = 0
		y = ({
			x = 1,
		}).x
		expect(y).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 963
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local array = {}
		-- ▼ Array.push ▼
		table.insert(array, 1)
		table.insert(array, 2)
		table.insert(array, 3)
		table.insert(array, 4)
		-- ▲ Array.push ▲
		local function f(i)
			local num
			local _binding = array
			local _key = i
			num = _binding[_key + 1]
			return num
		end
		expect(f(0)).to.equal(1)
		expect(f(1)).to.equal(2)
		expect(f(2)).to.equal(3)
		expect(f(3)).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 979
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local o = {
			a = 100,
			b = 100,
			c = 100,
			d = 100,
			[1] = 100,
			e = 100,
		}
		local f = function()
			return "6"
		end
		-- prettier-ignore
		local _binding = {
			a = 1,
			b = 2,
			c = 3,
			["9"] = 4,
			[5] = 5,
			["6"] = 6,
		}
		o.a = _binding.a
		o.b = _binding.b
		o.c = _binding["9"]
		o.d = _binding[5]
		local _key = f()
		o.e = _binding[_key]
		o[1] = _binding.c
		local i = 0
		local _fn = expect(o.a).to.equal
		i += 1
		_fn(i)
		local _fn_1 = expect(o.b).to.equal
		i += 1
		_fn_1(i)
		local _fn_2 = expect(o[1]).to.equal
		i += 1
		_fn_2(i)
		local _fn_3 = expect(o.c).to.equal
		i += 1
		_fn_3(i)
		local _fn_4 = expect(o.d).to.equal
		i += 1
		_fn_4(i)
		local _fn_5 = expect(o.e).to.equal
		i += 1
		_fn_5(i)
	end
end
return {
	test = test,
}
-- CASE 1006
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local truth = { "a", "b", "c", "d", "e", "f", "g" }
		local _array = {}
		local _length = #_array
		for _char in string.gmatch("abcdefg", utf8.charpattern) do
			_length += 1
			_array[_length] = _char
		end
		local _arg0 = function(x, i)
			return truth[i + 1] == x
		end
		-- ▼ ReadonlyArray.every ▼
		local _result = true
		for _k, _v in _array do
			if not _arg0(_v, _k - 1, _array) then
				_result = false
				break
			end
		end
		-- ▲ ReadonlyArray.every ▲
		expect(_result).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 1011
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local truth = { "a", "b", "c", '"', "d", "e", "f", "g" }
		local _array = {}
		local _length = #_array
		for _char in string.gmatch('abc"defg', utf8.charpattern) do
			_length += 1
			_array[_length] = _char
		end
		local _arg0 = function(x, i)
			return truth[i + 1] == x
		end
		-- ▼ ReadonlyArray.every ▼
		local _result = true
		for _k, _v in _array do
			if not _arg0(_v, _k - 1, _array) then
				_result = false
				break
			end
		end
		-- ▲ ReadonlyArray.every ▲
		expect(_result).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 1016
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local truth = { "a", "\n", "b", "c", '"', "d", "e", "\t", "f", "\\", "g" }
		local _array = {}
		local _length = #_array
		for _char in string.gmatch('a\nbc"de\tf\\g', utf8.charpattern) do
			_length += 1
			_array[_length] = _char
		end
		local _arg0 = function(x, i)
			return truth[i + 1] == x
		end
		-- ▼ ReadonlyArray.every ▼
		local _result = true
		for _k, _v in _array do
			if not _arg0(_v, _k - 1, _array) then
				_result = false
				break
			end
		end
		-- ▲ ReadonlyArray.every ▲
		expect(_result).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 1021
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local truth = { "'", "a", "b", "c", '"', "d", "e", "f", "g", "'" }
		local _array = {}
		local _length = #_array
		for _char in string.gmatch(`'abc"defg'`, utf8.charpattern) do
			_length += 1
			_array[_length] = _char
		end
		local _arg0 = function(x, i)
			return truth[i + 1] == x
		end
		-- ▼ ReadonlyArray.every ▼
		local _result = true
		for _k, _v in _array do
			if not _arg0(_v, _k - 1, _array) then
				_result = false
				break
			end
		end
		-- ▲ ReadonlyArray.every ▲
		expect(_result).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 1026
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local function catchLetters(...)
			local letterPairs = { ... }
			local i = 97
			for _, _binding in letterPairs do
				local a = _binding[1]
				local b = _binding[2]
				local _fn = expect(a).to.equal
				local _original = i
				i += 1
				_fn(string.char(_original))
				local _fn_1 = expect(b).to.equal
				local _original_1 = i
				i += 1
				_fn_1(string.char(_original_1))
			end
		end
		local _array = {}
		local _length = 0
		local _iterFunc = string.gmatch("abcdefghijklmnopqrstuvwxyz", "(%l)(%l)")
		while true do
			local _results = { _iterFunc() }
			if _results[1] == nil then
				break
			end
			_length += 1
			_array[_length] = _results
		end
		catchLetters(unpack(_array))
	end
end
return {
	test = test,
}
-- CASE 1038
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = string.gmatch("a,b,c", "[^,]+")
		local _value = { _binding() }
		local _done = _value[1] == nil
		local _binding_1 = if _done then nil else _value
		local a = _binding_1[1]
		local _value_1
		if not _done then
			local _value_2 = { _binding() }
			_done = _value_2[1] == nil
			_value_1 = if _done then nil else _value_2
		end
		local _binding_2 = _value_1
		local b = _binding_2[1]
		local _value_2
		if not _done then
			local _value_3 = { _binding() }
			_done = _value_3[1] == nil
			_value_2 = if _done then nil else _value_3
		end
		local _binding_3 = _value_2
		local c = _binding_3[1]
		expect(a).to.equal("a")
		expect(b).to.equal("b")
		expect(c).to.equal("c")
	end
end
return {
	test = test,
}
-- CASE 1045
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = string.gmatch("z,a,b,c", "[^,]+")
		local _value = _binding()
		local _done = _value == nil
		local _value_1
		if not _done then
			local _value_2 = { _binding() }
			_done = _value_2[1] == nil
			_value_1 = if _done then nil else _value_2
		end
		local _binding_1 = _value_1
		local a = _binding_1[1]
		local _value_2
		if not _done then
			local _value_3 = { _binding() }
			_done = _value_3[1] == nil
			_value_2 = if _done then nil else _value_3
		end
		local _binding_2 = _value_2
		local b = _binding_2[1]
		local _value_3
		if not _done then
			local _value_4 = { _binding() }
			_done = _value_4[1] == nil
			_value_3 = if _done then nil else _value_4
		end
		local _binding_3 = _value_3
		local c = _binding_3[1]
		expect(a).to.equal("a")
		expect(b).to.equal("b")
		expect(c).to.equal("c")
	end
end
return {
	test = test,
}
-- CASE 1052
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local expected = {
			[1] = true,
			[2] = true,
			[3] = true,
		}
		local _binding = {
			[1] = true,
			[2] = true,
			[3] = true,
		}
		local _key
		_key = next(_binding, _key)
		local _done = _key == nil
		local _consumed = {}
		if _key ~= nil then
			_consumed[_key] = true
		end
		local a = _key
		local _value
		if not _done then
			if _key ~= nil and _binding[_key] == nil then
				_key = nil
			end
			_key = next(_binding, _key)
			while _key ~= nil and _consumed[_key] do
				_key = next(_binding, _key)
			end
			_done = _key == nil
			_value = _key
		end
		if _key ~= nil then
			_consumed[_key] = true
		end
		local b = _value
		local _value_1
		if not _done then
			if _key ~= nil and _binding[_key] == nil then
				_key = nil
			end
			_key = next(_binding, _key)
			while _key ~= nil and _consumed[_key] do
				_key = next(_binding, _key)
			end
			_done = _key == nil
			_value_1 = _key
		end
		local c = _value_1
		-- ▼ Set.delete ▼
		local _valueExisted = expected[a] ~= nil
		expected[a] = nil
		-- ▲ Set.delete ▲
		expect(_valueExisted).to.equal(true)
		-- ▼ Set.delete ▼
		local _valueExisted_1 = expected[b] ~= nil
		expected[b] = nil
		-- ▲ Set.delete ▲
		expect(_valueExisted_1).to.equal(true)
		-- ▼ Set.delete ▼
		local _valueExisted_2 = expected[c] ~= nil
		expected[c] = nil
		-- ▲ Set.delete ▲
		expect(_valueExisted_2).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 1060
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = {
			[1] = true,
			[2] = true,
			[3] = true,
		}
		local _key
		_key = next(_binding, _key)
		local _done = _key == nil
		local _consumed = {}
		if _key ~= nil then
			_consumed[_key] = true
		end
		local a = _key
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				if _key ~= nil and _binding[_key] == nil then
					_key = nil
				end
				_key = next(_binding, _key)
				while _key ~= nil and _consumed[_key] do
					_key = next(_binding, _key)
				end
				if _key == nil then
					break
				end
				_length += 1
				_rest[_length] = _key
			end
		end
		local rest = _rest
		expect(#rest).to.equal(2)
		expect(table.find(rest, a) ~= nil).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 1066
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local expected = {
			a = 1,
			b = 2,
			c = 3,
		}
		local _binding = {
			a = 1,
			b = 2,
			c = 3,
		}
		local _key
		local _value
		_key, _value = next(_binding, _key)
		local _done = _key == nil
		local _consumed = {}
		if _key ~= nil then
			_consumed[_key] = true
		end
		local a = if _done then nil else { _key, _value }
		local _value_1
		if not _done then
			local _value_2
			if _key ~= nil and _binding[_key] == nil then
				_key = nil
			end
			_key, _value_2 = next(_binding, _key)
			while _key ~= nil and _consumed[_key] do
				_key, _value_2 = next(_binding, _key)
			end
			_done = _key == nil
			_value_1 = if _done then nil else { _key, _value_2 }
		end
		if _key ~= nil then
			_consumed[_key] = true
		end
		local b = _value_1
		local _value_2
		if not _done then
			local _value_3
			if _key ~= nil and _binding[_key] == nil then
				_key = nil
			end
			_key, _value_3 = next(_binding, _key)
			while _key ~= nil and _consumed[_key] do
				_key, _value_3 = next(_binding, _key)
			end
			_done = _key == nil
			_value_2 = if _done then nil else { _key, _value_3 }
		end
		local c = _value_2
		expect(expected[a[1]]).to.equal(a[2])
		local _arg0 = a[1]
		-- ▼ Map.delete ▼
		local _valueExisted = expected[_arg0] ~= nil
		expected[_arg0] = nil
		-- ▲ Map.delete ▲
		expect(_valueExisted).to.equal(true)
		expect(expected[b[1]]).to.equal(b[2])
		local _arg0_1 = b[1]
		-- ▼ Map.delete ▼
		local _valueExisted_1 = expected[_arg0_1] ~= nil
		expected[_arg0_1] = nil
		-- ▲ Map.delete ▲
		expect(_valueExisted_1).to.equal(true)
		expect(expected[c[1]]).to.equal(c[2])
		local _arg0_2 = c[1]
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
-- CASE 1089
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local expected = {
			a = 1,
			b = 2,
			c = 3,
		}
		local _binding = {
			a = 1,
			b = 2,
			c = 3,
		}
		local _key
		local _value
		_key, _value = next(_binding, _key)
		local _done = _key == nil
		local _consumed = {}
		if _key ~= nil then
			_consumed[_key] = true
		end
		local a = if _done then nil else { _key, _value }
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value_1
				if _key ~= nil and _binding[_key] == nil then
					_key = nil
				end
				_key, _value_1 = next(_binding, _key)
				while _key ~= nil and _consumed[_key] do
					_key, _value_1 = next(_binding, _key)
				end
				if _key == nil then
					break
				end
				_length += 1
				_rest[_length] = { _key, _value_1 }
			end
		end
		local rest = _rest
		expect(expected[a[1]]).to.equal(a[2])
		local _arg0 = a[1]
		-- ▼ Map.delete ▼
		local _valueExisted = expected[_arg0] ~= nil
		expected[_arg0] = nil
		-- ▲ Map.delete ▲
		expect(_valueExisted).to.equal(true)
		expect(expected[rest[1][1]]).to.equal(rest[1][2])
		local _arg0_1 = rest[1][1]
		-- ▼ Map.delete ▼
		local _valueExisted_1 = expected[_arg0_1] ~= nil
		expected[_arg0_1] = nil
		-- ▲ Map.delete ▲
		expect(_valueExisted_1).to.equal(true)
		expect(expected[rest[2][1]]).to.equal(rest[2][2])
		local _arg0_2 = rest[2][1]
		-- ▼ Map.delete ▼
		local _valueExisted_2 = expected[_arg0_2] ~= nil
		expected[_arg0_2] = nil
		-- ▲ Map.delete ▲
		expect(_valueExisted_2).to.equal(true)
		-- ▼ ReadonlyMap.size ▼
		local _size = 0
		for _ in expected do
			_size += 1
		end
		-- ▲ ReadonlyMap.size ▲
		expect(_size).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 1114
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local array = { 1, 2 }
		array[1], array[2] = array[2], array[1]
		expect(array[1]).to.equal(2)
		expect(array[2]).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 1121
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local array = { 1, 2 }
		local a = 0
		local b = 1
		array[a + 1], array[b + 1] = array[b + 1], array[a + 1]
		expect(array[a + 1]).to.equal(2)
		expect(array[b + 1]).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 1130
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local o = {
			a = 1,
			b = 2,
			c = 3,
		}
		local function f(x)
			local _key = x
			local a = o[_key]
			if a == nil then
				a = 0
			end
			return a
		end
		local function g(x)
			local b = o.x
			if b == nil then
				b = 2
			end
			return b
		end
		expect(f("a")).to.equal(1)
		expect(f("b")).to.equal(2)
		expect(f("c")).to.equal(3)
		expect(f("d")).to.equal(0)
		expect(g("a")).to.equal(2)
		expect(g("d")).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 1152
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local array = { 3, 4 }
		local a = 0
		local b = 1
		local _binding = array
		local _key = a
		array[b + 1] = _binding[_key + 1]
		local _key_1 = b
		array[a + 1] = _binding[_key_1 + 1]
		expect(array[a + 1]).to.equal(3)
		expect(array[b + 1]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1161
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local y = 0
		local x = ({
			x = nil,
		}).x
		if x == nil then
			local _original = y
			y += 1
			x = _original
		end
		expect(x).to.equal(0)
		expect(y).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 1168
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local x = 123
		local y = ({
			x = x,
		}).x
		expect(y).to.equal(123)
	end
end
return {
	test = test,
}
-- CASE 1174
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local x = 456
		local _binding = {
			[1] = x,
		}
		local y = _binding[1]
		expect(y).to.equal(456)
	end
end
return {
	test = test,
}
-- CASE 1180
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local x = 789
		-- prettier-ignore
		local _binding = {
			str = x,
		}
		local y = _binding.str
		expect(y).to.equal(789)
	end
end
return {
	test = test,
}
-- CASE 1187
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local str = "xyz"
		local _matcher = string.gmatch(str, utf8.charpattern)
		local a = _matcher()
		local b = _matcher()
		local c = _matcher()
		expect(a).to.equal("x")
		expect(b).to.equal("y")
		expect(c).to.equal("z")
	end
end
return {
	test = test,
}
-- CASE 1195
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = "xyz"
		local _matcher = string.gmatch(_binding, utf8.charpattern)
		local a = _matcher()
		local b = _matcher()
		local c = _matcher()
		expect(a).to.equal("x")
		expect(b).to.equal("y")
		expect(c).to.equal("z")
	end
end
return {
	test = test,
}
-- CASE 1202
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a = 0
		local b = 0
		local c = 0
		local _binding = {
			a = 4,
			b = 5,
			c = 6,
		}
		a = _binding.a
		b = _binding.b
		c = _binding.c
		expect(a).to.equal(4)
		expect(b).to.equal(5)
		expect(c).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 1212
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a
		local b
		local c
		local _binding = {
			a = 1,
			b = 2,
			c = 3,
			d = 4,
		}
		a = _binding.a
		b = _binding.b
		local _rest = {}
		local _extracted = {
			a = true,
			b = true,
		}
		for _key, _value in _binding do
			if not _extracted[_key] then
				_rest[_key] = _value
			end
		end
		c = _rest
		expect(a).to.equal(1)
		expect(b).to.equal(2)
		expect(c.c).to.equal(3)
		expect(c.d).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 1221
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a = 0
		local b = 0
		local c = 0
		local _binding = {
			x = 4,
			y = 5,
			z = 6,
		}
		a = _binding.x
		b = _binding.y
		c = _binding.z
		expect(a).to.equal(4)
		expect(b).to.equal(5)
		expect(c).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 1231
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local obj = {
			a = {
				b = {
					c = {
						d = "NEST!",
					},
				},
			},
		}
		local d = ""
		local _binding = obj
		local _binding_1 = _binding.a
		local _binding_2 = _binding_1.b
		local _binding_3 = _binding_2.c
		d = _binding_3.d
		expect(d).to.equal("NEST!")
	end
end
return {
	test = test,
}
-- CASE 1252
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local obj = {
			a = {
				b = {
					c = {
						d = "NEST!",
					},
				},
			},
		}
		local str = ""
		local _binding = obj
		local _binding_1 = _binding.a
		local _binding_2 = _binding_1.b
		local _binding_3 = _binding_2.c
		str = _binding_3.d
		expect(str).to.equal("NEST!")
	end
end
return {
	test = test,
}
-- CASE 1273
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = {}
		local x = _binding[1]
		if x == nil then
			x = 5
		end
		expect(x).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 1278
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local empty = {}
		local values = { 42, 99 }
		local x = 1
		local rounded = empty[1]
		if rounded == nil then
			rounded = x + 1e16 - 1e16
		end
		local sum = empty[2]
		if sum == nil then
			sum = x + 1_000
		end
		local item = empty[3]
		if item == nil then
			item = table.remove(values, x)
		end
		expect(rounded).to.equal(0)
		expect(sum).to.equal(1001)
		expect(item).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 1289
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a = 0
		local b = 0
		a, b = 1, 3
		expect(a).to.equal(1)
		expect(b).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1297
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a = 0
		local b = 0
		local _binding = {}
		local _binding_1 = _binding[1]
		if _binding_1 == nil then
			_binding_1 = 5
		end
		a = _binding_1
		local _binding_2 = _binding[2]
		if _binding_2 == nil then
			_binding_2 = 6
		end
		b = _binding_2
		expect(a).to.equal(5)
		expect(b).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 1305
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a = 0
		local b = 0
		local _binding = {}
		local _binding_1 = _binding.a
		if _binding_1 == nil then
			_binding_1 = 5
		end
		a = _binding_1
		local _binding_2 = _binding.b
		if _binding_2 == nil then
			_binding_2 = 6
		end
		b = _binding_2
		expect(a).to.equal(5)
		expect(b).to.equal(6)
	end
end
return {
	test = test,
}
-- CASE 1313
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local y = 0
		y = ({}).x
		if y == nil then
			y = 5
		end
		expect(y).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 1319
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a = ""
		local obj = {
			x = {
				heck = true,
			},
		}
		local _binding = obj
		local _binding_1 = _binding.x
		local _key
		_key = next(_binding_1, _key)
		local _done = _key == nil
		a = _key
		expect(a).to.equal("heck")
	end
end
return {
	test = test,
}
-- CASE 1330
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a
		local obj = {
			x = {
				heck = 123,
			},
		}
		local _binding = obj
		local _binding_1 = _binding.x
		local _key
		local _value
		_key, _value = next(_binding_1, _key)
		local _done = _key == nil
		a = if _done then nil else { _key, _value }
		expect(a[1]).to.equal("heck")
		expect(a[2]).to.equal(123)
	end
end
return {
	test = test,
}
-- CASE 1342
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a
		local b
		local obj = {
			x = {
				heck = 123,
			},
		}
		local _binding = obj
		local _binding_1 = _binding.x
		local _key
		local _value
		_key, _value = next(_binding_1, _key)
		local _done = _key == nil
		local _binding_2 = if _done then nil else { _key, _value }
		a = _binding_2[1]
		b = _binding_2[2]
		expect(a).to.equal("heck")
		expect(b).to.equal(123)
	end
end
return {
	test = test,
}
-- CASE 1355
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a
		local b
		local obj = {
			x = { {
				heck = 123,
			} },
		}
		local _binding = obj
		local _binding_1 = _binding.x
		local _binding_2 = _binding_1[1]
		local _key
		local _value
		_key, _value = next(_binding_2, _key)
		local _done = _key == nil
		local _binding_3 = if _done then nil else { _key, _value }
		a = _binding_3[1]
		b = _binding_3[2]
		expect(a).to.equal("heck")
		expect(b).to.equal(123)
	end
end
return {
	test = test,
}
-- CASE 1368
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a
		local obj = {
			x = { {
				heck = true,
			} },
		}
		local _binding = obj
		local _binding_1 = _binding.x
		local _binding_2 = _binding_1[1]
		local _key
		_key = next(_binding_2, _key)
		local _done = _key == nil
		a = _key
		expect(a).to.equal("heck")
	end
end
return {
	test = test,
}
-- CASE 1379
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a
		local obj = {
			x = { {
				heck = true,
			} },
		}
		local _binding = obj
		local _binding_1 = _binding.x
		local _binding_2 = _binding_1[1]
		local _key
		_key = next(_binding_2, _key)
		local _done = _key == nil
		local _binding_3 = _key
		local _matcher = string.gmatch(_binding_3, utf8.charpattern)
		a = _matcher()
		expect(a).to.equal("h")
	end
end
return {
	test = test,
}
-- CASE 1396
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local obj = {
			x = generatorValues(),
		}
		local a = 0
		local b = 0
		local c = 0
		local _binding = obj
		local _binding_1 = _binding.x
		local _next = _binding_1.next
		local _result = _next()
		local _done = _result.done
		a = if _done then nil else _result.value
		local _value
		if not _done then
			local _result_1 = _next()
			_done = _result_1.done
			_value = if _done then nil else _result_1.value
		end
		b = _value
		local _value_1
		if not _done then
			local _result_1 = _next()
			_done = _result_1.done
			_value_1 = if _done then nil else _result_1.value
		end
		c = _value_1
		expect(a).to.equal(1)
		expect(b).to.equal(2)
		expect(c).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1411
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = generatorValues()
		local _next = _binding.next
		local _result = _next()
		local _done = _result.done
		local a = if _done then nil else _result.value
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _result_1 = _next()
				if _result_1.done then
					break
				end
				_length += 1
				_rest[_length] = _result_1.value
			end
		end
		local rest = _rest
		expect(a).to.equal(1)
		expect(#rest).to.equal(2)
		expect(rest[1]).to.equal(2)
		expect(rest[2]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1419
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local obj = {
			x = { generatorValues() },
		}
		local a = 0
		local b = 0
		local c = 0
		local _binding = obj
		local _binding_1 = _binding.x
		local _binding_2 = _binding_1[1]
		local _next = _binding_2.next
		local _result = _next()
		local _done = _result.done
		a = if _done then nil else _result.value
		local _value
		if not _done then
			local _result_1 = _next()
			_done = _result_1.done
			_value = if _done then nil else _result_1.value
		end
		b = _value
		local _value_1
		if not _done then
			local _result_1 = _next()
			_done = _result_1.done
			_value_1 = if _done then nil else _result_1.value
		end
		c = _value_1
		expect(a).to.equal(1)
		expect(b).to.equal(2)
		expect(c).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1434
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local obj = {
			x = "abc",
		}
		local a = ""
		local b = ""
		local c = ""
		local _binding = obj
		local _binding_1 = _binding.x
		local _matcher = string.gmatch(_binding_1, utf8.charpattern)
		a = _matcher()
		b = _matcher()
		c = _matcher()
		expect(a).to.equal("a")
		expect(b).to.equal("b")
		expect(c).to.equal("c")
	end
end
return {
	test = test,
}
-- CASE 1449
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local obj = {
			x = {
				foo = 1,
			},
		}
		local a = ""
		local _binding = obj
		local _binding_1 = _binding.x
		local _key
		local _value
		_key, _value = next(_binding_1, _key)
		local _done = _key == nil
		local _binding_2 = if _done then nil else { _key, _value }
		local _binding_3 = _binding_2[1]
		local _matcher = string.gmatch(_binding_3, utf8.charpattern)
		local _binding_4 = _matcher()
		local _matcher_1 = string.gmatch(_binding_4, utf8.charpattern)
		local _binding_5 = _matcher_1()
		local _matcher_2 = string.gmatch(_binding_5, utf8.charpattern)
		a = _matcher_2()
		expect(a).to.equal("f")
	end
end
return {
	test = test,
}
-- CASE 1463
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = "hello"
		local _matcher = string.gmatch(_binding, utf8.charpattern)
		local h = _matcher()
		local e = _matcher()
		local _rest = {}
		for _char in _matcher do
			table.insert(_rest, _char)
		end
		local llo = _rest
		expect(h).to.equal("h")
		expect(e).to.equal("e")
		expect(table.concat(llo, "")).to.equal("llo")
		local _binding_1 = "🍓a🍉b🥝c"
		local _matcher_1 = string.gmatch(_binding_1, utf8.charpattern)
		local _rest_1 = {}
		for _char in _matcher_1 do
			table.insert(_rest_1, _char)
		end
		local fruits = _rest_1
		expect(fruits[1]).to.equal("🍓")
		expect(fruits[2]).to.equal("a")
		expect(fruits[3]).to.equal("🍉")
		expect(fruits[4]).to.equal("b")
		expect(fruits[5]).to.equal("🥝")
		expect(fruits[6]).to.equal("c")
	end
end
return {
	test = test,
}
-- CASE 1479
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = "a🍓bc"
		local _matcher = string.gmatch(_binding, utf8.charpattern)
		_matcher()
		local second = _matcher()
		_matcher()
		local _rest = {}
		for _char in _matcher do
			table.insert(_rest, _char)
		end
		local rest = _rest
		expect(second).to.equal("🍓")
		expect(#rest).to.equal(1)
		expect(rest[1]).to.equal("c")
	end
end
return {
	test = test,
}
-- CASE 1487
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = "a"
		local _matcher = string.gmatch(_binding, utf8.charpattern)
		local first = _matcher()
		local second = _matcher()
		if second == nil then
			second = "fallback"
		end
		local _rest = {}
		for _char in _matcher do
			table.insert(_rest, _char)
		end
		local rest = _rest
		local _binding_1 = ""
		local _matcher_1 = string.gmatch(_binding_1, utf8.charpattern)
		local empty = _matcher_1()
		if empty == nil then
			empty = "empty"
		end
		local _rest_1 = {}
		for _char in _matcher_1 do
			table.insert(_rest_1, _char)
		end
		local emptyRest = _rest_1
		local _binding_2 = ""
		local _matcher_2 = string.gmatch(_binding_2, utf8.charpattern)
		local _rest_2 = {}
		for _char in _matcher_2 do
			table.insert(_rest_2, _char)
		end
		local onlyRest = _rest_2
		expect(first).to.equal("a")
		expect(second).to.equal("fallback")
		expect(#rest).to.equal(0)
		expect(empty).to.equal("empty")
		expect(#emptyRest).to.equal(0)
		expect(#onlyRest).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 1500
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local first = ""
		local rest = {}
		local _binding = "a🍓bc"
		local _matcher = string.gmatch(_binding, utf8.charpattern)
		first = _matcher()
		_matcher()
		local _rest = {}
		for _char in _matcher do
			table.insert(_rest, _char)
		end
		rest = _rest
		expect(first).to.equal("a")
		expect(table.concat(rest, "")).to.equal("bc")
	end
end
return {
	test = test,
}
-- CASE 1510
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = "🍓ab"
		local _matcher = string.gmatch(_binding, utf8.charpattern)
		local _binding_1 = _matcher()
		local _matcher_1 = string.gmatch(_binding_1, utf8.charpattern)
		local first = _matcher_1()
		local _rest = {}
		for _char in _matcher_1 do
			table.insert(_rest, _char)
		end
		local inner = _rest
		local _rest_1 = {}
		for _char in _matcher do
			table.insert(_rest_1, _char)
		end
		local outer = _rest_1
		expect(first).to.equal("🍓")
		expect(#inner).to.equal(0)
		expect(table.concat(outer, "")).to.equal("ab")
	end
end
return {
	test = test,
}
-- CASE 1518
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local heads = {}
		local tails = {}
		for _, _binding in { "abc", "def" } do
			local _matcher = string.gmatch(_binding, utf8.charpattern)
			local first = _matcher()
			local _rest = {}
			for _char in _matcher do
				table.insert(_rest, _char)
			end
			local rest = _rest
			table.insert(heads, first)
			table.insert(tails, table.concat(rest, ""))
		end
		expect(table.concat(heads, "")).to.equal("ad")
		expect(table.concat(tails, "")).to.equal("bcef")
	end
end
return {
	test = test,
}
-- CASE 1531
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local function foo()
			return TS.generator(function()
				coroutine.yield("abc")
			end)
		end
		local obj = {
			x = foo(),
		}
		local a = ""
		local b = ""
		local c = ""
		local _binding = obj
		local _binding_1 = _binding.x
		local _next = _binding_1.next
		local _result = _next()
		local _done = _result.done
		local _binding_2 = if _done then nil else _result.value
		local _matcher = string.gmatch(_binding_2, utf8.charpattern)
		a = _matcher()
		b = _matcher()
		c = _matcher()
		expect(a).to.equal("a")
		expect(b).to.equal("b")
		expect(c).to.equal("c")
	end
end
return {
	test = test,
}
-- CASE 1553
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local x = 0
		pcall(function()
			x = 123
			return x
		end)
		expect(x).to.equal(123)
	end
end
return {
	test = test,
}
-- CASE 1559
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local x = 0
		pcall(function()
			x = 123
			return x
		end)
		expect(x).to.equal(123)
		local array = { 1 }
		local object = {
			value = 2,
		}
		expect(array).to.equal(array)
		expect(object).to.equal(object)
		pcall(function()
			local _original = x
			x += 1
			return _original
		end)
		expect(x).to.equal(124)
	end
end
return {
	test = test,
}
-- CASE 1574
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local x = 0
		local a = {
			b = function(param)
				x = param
			end,
		}
		local b = a.b
		b(123)
		expect(x).to.equal(123)
	end
end
return {
	test = test,
}
-- CASE 1590
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _binding = { returnsLuaTuple() }
		local a = _binding[1]
		local b = _binding[2]
		local c = _binding[3]
		local rest = table.move(_binding, 4, #_binding, 1, {})
		expect(a).to.equal(1)
		expect(b).to.equal(2)
		expect(c).to.equal(3)
		expect(rest[1]).to.equal(4)
		expect(rest[2]).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 1599
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a
		local b
		local c
		local rest
		local _binding = { returnsLuaTuple() }
		a = _binding[1]
		b = _binding[2]
		c = _binding[3]
		rest = table.move(_binding, 4, #_binding, 1, {})
		expect(a).to.equal(1)
		expect(b).to.equal(2)
		expect(c).to.equal(3)
		expect(rest[1]).to.equal(4)
		expect(rest[2]).to.equal(5)
	end
end
return {
	test = test,
}
-- CASE 1612
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local _result = returnsLuaTuple
		if _result ~= nil then
			_result = { _result() }
		end
		local a = _result[1]
		local b = _result[2]
		local c = _result[3]
		expect(a).to.equal(1)
		expect(b).to.equal(2)
		expect(c).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 1619
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- eslint-disable prefer-const
local function makePair(first, second)
	return first, second
end
local function test()
	local function generatorValues()
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
	local function returnsLuaTuple()
		return 1, 2, 3, 4, 5
	end
	do
		local a
		local b
		local c
		local _result = returnsLuaTuple
		if _result ~= nil then
			_result = { _result() }
		end
		local _binding = _result
		a = _binding[1]
		b = _binding[2]
		c = _binding[3]
		expect(a).to.equal(1)
		expect(b).to.equal(2)
		expect(c).to.equal(3)
	end
end
return {
	test = test,
}
