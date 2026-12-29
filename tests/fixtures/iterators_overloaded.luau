-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- An iterator whose `next` has overloads is given what any of them takes, and what its `return`
-- gives counts as well.
local function count(last)
	local at = 0
	return {
		next = function(self, skip)
			at += 1
			return {
				value = if type(skip) == "number" then at * 10 + skip else at,
				done = at > last,
			}
		end,
		["return"] = function(self)
			return {
				value = "cut",
				done = true,
			}
		end,
		["@@iterator"] = function(self)
			return self
		end,
	}
end
local function counted()
	return TS.generator(function()
		local _iterable = count(3)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _currentInput
		while true do
			local _result = _next(_iterator, _currentInput)
			if _result.done then
				break
			end
			_currentInput = coroutine.yield(_result.value)
		end
	end)
end
local function twice()
	return TS.generator(function()
		local _iterable = count(2)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _currentInput
		while true do
			local _result = _next(_iterator, _currentInput)
			if _result.done then
				break
			end
			_currentInput = coroutine.yield(_result.value)
		end
		coroutine.yield(10)
		local _iterable_1 = count(1)
		local _iterator_1 = _iterable_1["@@iterator"](_iterable_1)
		local _next_1 = _iterator_1.next
		local _currentInput_1
		while true do
			local _result = _next_1(_iterator_1, _currentInput_1)
			if _result.done then
				break
			end
			_currentInput_1 = coroutine.yield(_result.value)
		end
	end)
end
local function kept()
	return TS.generator(function()
		local _iterable = count(1)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _currentInput
		local _returnValue
		while true do
			local _result = _next(_iterator, _currentInput)
			if _result.done then
				_returnValue = _result.value
				break
			end
			_currentInput = coroutine.yield(_result.value)
		end
		local last = _returnValue
		coroutine.yield("after")
		return last
	end)
end
local first = counted()
local second = twice()
local third = kept()
for i = 0, 3 do
	local a = first.next("on")
	local b = second.next(i)
	local c = third.next(if i > 1 then "on" else i)
	print(a.done, if a.done then "end" else a.value)
	print(b.done, if b.done then "end" else b.value)
	print(c.done, if c.done then "end" else c.value)
end
return nil
