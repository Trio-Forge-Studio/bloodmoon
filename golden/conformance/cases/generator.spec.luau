-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function generate()
			return TS.generator(function()
				coroutine.yield()
				return 42
			end)
		end
		local iterator = generate()
		local yielded = iterator.next()
		expect(yielded.done).to.equal(false)
		expect(yielded.value).to.equal(nil)
		local completed = iterator.next()
		expect(completed.done).to.equal(true)
		expect(completed.value).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 18
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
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
			function Counter:constructor(value)
				self.value = value
			end
			function Counter:values()
				return TS.generator(function()
					coroutine.yield(self.value)
					self.value += 1
					coroutine.yield(self.value)
				end)
			end
		end
		local _array = {}
		local _length = #_array
		for _result in Counter.new(4):values().next do
			if _result.done then
				break
			end
			_length += 1
			_array[_length] = _result.value
		end
		local values = _array
		expect(table.concat(values, ",")).to.equal("4,5")
	end
end
return {
	test = test,
}
-- CASE 32
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			return TS.generator(function()
				coroutine.yield(1)
			end)
		end
		for _result in foo().next do
			if _result.done then
				break
			end
			local result = _result.value
			expect(result).to.equal(1)
		end
	end
end
return {
	test = test,
}
-- CASE 42
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			return TS.generator(function()
				coroutine.yield(10)
				coroutine.yield(20)
			end)
		end
		local _array = {}
		local _length = #_array
		for _result in foo().next do
			if _result.done then
				break
			end
			_length += 1
			_array[_length] = _result.value
		end
		local result = _array
		expect(#result).to.equal(2)
		expect(result[1]).to.equal(10)
		expect(result[2]).to.equal(20)
	end
end
return {
	test = test,
}
-- CASE 54
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			return TS.generator(function()
				coroutine.yield(1)
			end)
		end
		local function bar()
			return TS.generator(function()
				local generated = foo()
				local _next = generated.next
				local _currentInput
				while true do
					local _result = _next(_currentInput)
					if _result.done then
						break
					end
					_currentInput = coroutine.yield(_result.value)
				end
				local _next_1 = generated.next
				local _currentInput_1
				while true do
					local _result = _next_1(_currentInput_1)
					if _result.done then
						break
					end
					_currentInput_1 = coroutine.yield(_result.value)
				end
			end)
		end
		local _array = {}
		local _length = #_array
		for _result in bar().next do
			if _result.done then
				break
			end
			_length += 1
			_array[_length] = _result.value
		end
		local result = _array
		expect(#result).to.equal(1)
		expect(result[1]).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 70
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function a()
			return TS.generator(function()
				coroutine.yield(1)
				coroutine.yield(2)
				return 3
			end)
		end
		local function c()
			return TS.generator(function()
				return 61
			end)
		end
		local function b()
			return TS.generator(function()
				coroutine.yield(0)
				local _next = c().next
				local _currentInput
				while true do
					local _result = _next(_currentInput)
					if _result.done then
						break
					end
					_currentInput = coroutine.yield(_result.value)
				end
				local _next_1 = a().next
				local _currentInput_1
				local _returnValue
				while true do
					local _result = _next_1(_currentInput_1)
					if _result.done then
						_returnValue = _result.value
						break
					end
					_currentInput_1 = coroutine.yield(_result.value)
				end
				local output = _returnValue
				coroutine.yield(output)
				coroutine.yield(4)
				return 5
			end)
		end
		local _array = {}
		local _length = #_array
		for _result in b().next do
			if _result.done then
				break
			end
			_length += 1
			_array[_length] = _result.value
		end
		local result = _array
		expect(#result).to.equal(5)
		expect(result[1]).to.equal(0)
		expect(result[2]).to.equal(1)
		expect(result[3]).to.equal(2)
		expect(result[4]).to.equal(3)
		expect(result[5]).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 99
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function inner()
			return TS.generator(function()
				return coroutine.yield()
			end)
		end
		local function outer()
			return TS.generator(function()
				local _next = inner().next
				local _currentInput
				local _returnValue
				while true do
					local _result = _next(_currentInput)
					if _result.done then
						_returnValue = _result.value
						break
					end
					_currentInput = coroutine.yield(_result.value)
				end
				return _returnValue
			end)
		end
		local iterator = outer()
		local yielded = iterator.next()
		expect(yielded.done).to.equal(false)
		expect(yielded.value).to.equal(nil)
		local completed = iterator.next(42)
		expect(completed.done).to.equal(true)
		expect(completed.value).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 118
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function inner()
			return TS.generator(function()
				local first = coroutine.yield(1)
				local second = coroutine.yield(first + 2)
				return second + 3
			end)
		end
		local function middle()
			return TS.generator(function()
				local _next = inner().next
				local _currentInput
				local _returnValue
				while true do
					local _result = _next(_currentInput)
					if _result.done then
						_returnValue = _result.value
						break
					end
					_currentInput = coroutine.yield(_result.value)
				end
				return _returnValue
			end)
		end
		local function outer()
			return TS.generator(function()
				local _next = middle().next
				local _currentInput
				local _returnValue
				while true do
					local _result = _next(_currentInput)
					if _result.done then
						_returnValue = _result.value
						break
					end
					_currentInput = coroutine.yield(_result.value)
				end
				return _returnValue
			end)
		end
		local iterator = outer()
		expect(iterator.next().value).to.equal(1)
		expect(iterator.next(10).value).to.equal(12)
		local completed = iterator.next(20)
		expect(completed.done).to.equal(true)
		expect(completed.value).to.equal(23)
	end
end
return {
	test = test,
}
-- CASE 142
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function inner()
			return TS.generator(function()
				return coroutine.yield()
			end)
		end
		local function outer()
			return TS.generator(function()
				local _next = inner().next
				local _currentInput
				local _returnValue
				while true do
					local _result = _next(_currentInput)
					if _result.done then
						_returnValue = _result.value
						break
					end
					_currentInput = coroutine.yield(_result.value)
				end
				return _returnValue
			end)
		end
		local function checkInput(input)
			local iterator = outer()
			iterator.next()
			local completed = iterator.next(input)
			expect(completed.done).to.equal(true)
			expect(completed.value).to.equal(input)
		end
		checkInput(false)
		checkInput(nil)
	end
end
return {
	test = test,
}
-- CASE 164
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function inner()
			return TS.generator(function()
				coroutine.yield(1)
				return 2
			end)
		end
		local calls = 0
		local source = inner()
		local function getIterator()
			calls += 1
			return source
		end
		local function outer()
			return TS.generator(function()
				local _next = getIterator().next
				local _currentInput
				local _returnValue
				while true do
					local _result = _next(_currentInput)
					if _result.done then
						_returnValue = _result.value
						break
					end
					_currentInput = coroutine.yield(_result.value)
				end
				return _returnValue
			end)
		end
		local iterator = outer()
		expect(iterator.next().value).to.equal(1)
		source.next = function()
			return {
				done = true,
				value = 99,
			}
		end
		local completed = iterator.next()
		expect(completed.done).to.equal(true)
		expect(completed.value).to.equal(2)
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
