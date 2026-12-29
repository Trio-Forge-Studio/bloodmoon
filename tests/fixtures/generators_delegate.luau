-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local function inner()
	return TS.generator(function()
		coroutine.yield(1)
		return "inner"
	end)
end
local function outer()
	return TS.generator(function()
		local _next = inner().next
		local _currentInput
		while true do
			local _result = _next(_currentInput)
			if _result.done then
				break
			end
			_currentInput = coroutine.yield(_result.value)
		end
		local _next_1 = inner().next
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
		local got = _returnValue
		coroutine.yield(got)
		local last = ""
		local _next_2 = inner().next
		local _currentInput_2
		local _returnValue_1
		while true do
			local _result = _next_2(_currentInput_2)
			if _result.done then
				_returnValue_1 = _result.value
				break
			end
			_currentInput_2 = coroutine.yield(_result.value)
		end
		last = _returnValue_1
		local _next_3 = inner().next
		local _currentInput_3
		local _returnValue_2
		while true do
			local _result = _next_3(_currentInput_3)
			if _result.done then
				_returnValue_2 = _result.value
				break
			end
			_currentInput_3 = coroutine.yield(_result.value)
		end
		last ..= _returnValue_2
		local _next_4 = inner().next
		local _currentInput_4
		local _returnValue_3
		while true do
			local _result = _next_4(_currentInput_4)
			if _result.done then
				_returnValue_3 = _result.value
				break
			end
			_currentInput_4 = coroutine.yield(_result.value)
		end
		print(1, _returnValue_3, last)
		local _next_5 = inner().next
		local _currentInput_5
		local _returnValue_4
		while true do
			local _result = _next_5(_currentInput_5)
			if _result.done then
				_returnValue_4 = _result.value
				break
			end
			_currentInput_5 = coroutine.yield(_result.value)
		end
		if _returnValue_4 == "inner" then
			coroutine.yield("yes")
		end
		local _next_6 = inner().next
		local _currentInput_6
		while true do
			local _result = _next_6(_currentInput_6)
			if _result.done then
				break
			end
			_currentInput_6 = coroutine.yield(_result.value)
		end
		for i = 0, 0 do
			local _next_7 = inner().next
			local _currentInput_7
			local _returnValue_5
			while true do
				local _result = _next_7(_currentInput_7)
				if _result.done then
					_returnValue_5 = _result.value
					break
				end
				_currentInput_7 = coroutine.yield(_result.value)
			end
			local again = _returnValue_5
			coroutine.yield(again)
		end
		local _next_7 = get().next
		local _currentInput_7
		local _returnValue_5
		while true do
			local _result = _next_7(_currentInput_7)
			if _result.done then
				_returnValue_5 = _result.value
				break
			end
			_currentInput_7 = coroutine.yield(_result.value)
		end
		return _returnValue_5
	end)
end
local function chosen(first)
	return TS.generator(function()
		local _next = (if first then inner() else get()).next
		local _currentInput
		while true do
			local _result = _next(_currentInput)
			if _result.done then
				break
			end
			_currentInput = coroutine.yield(_result.value)
		end
		local _condition = first
		if _condition then
			local _next_1 = inner().next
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
			_condition = _returnValue
		end
		local x = _condition
		coroutine.yield(x)
	end)
end
local function tried()
	return TS.generator(function()
		local _success, _error = pcall(function()
			coroutine.yield(1)
			local _next = inner().next
			local _currentInput
			while true do
				local _result = _next(_currentInput)
				if _result.done then
					break
				end
				_currentInput = coroutine.yield(_result.value)
			end
		end)
		local _thrown
		if not _success then
			_success, _error = xpcall(function()
				coroutine.yield(2)
			end, TS.keep)
			_thrown = not _success and TS.kept(_error)
		end
		coroutine.yield(3)
		if not _success then
			error(TS.rethrown(_error, _thrown), 0)
		end
		return 4
	end)
end
local held = inner()
local function fromVariable()
	return TS.generator(function()
		local _next = held.next
		local _currentInput
		while true do
			local _result = _next(_currentInput)
			if _result.done then
				break
			end
			_currentInput = coroutine.yield(_result.value)
		end
		local gen = get()
		local _next_1 = gen.next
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
		return _returnValue
	end)
end
local function nested()
	return TS.generator(function()
		local make = function()
			return TS.generator(function()
				coroutine.yield("deep")
			end)
		end
		local arrow = function()
			return 1
		end
		coroutine.yield(arrow())
		local _next = make().next
		local _currentInput
		while true do
			local _result = _next(_currentInput)
			if _result.done then
				break
			end
			_currentInput = coroutine.yield(_result.value)
		end
	end)
end
local typed = function()
	return TS.generator(function()
		coroutine.yield("a")
		coroutine.yield("b")
	end)
end
local function drained()
	local out = {}
	local keep = function(value)
		if value == nil then
			return nil
		end
		local some = value
		table.insert(out, some)
	end
	local go = function(gen)
		local step = gen.next()
		while not step.done do
			keep(step.value)
			step = gen.next()
		end
		keep("end")
		keep(step.value)
	end
	go(outer())
	go(chosen(true))
	go(chosen(false))
	go(fromVariable())
	go(nested())
	go(typed())
	return out
end
local function drainedTry()
	local out = {}
	for _result in tried().next do
		if _result.done then
			break
		end
		local v = _result.value
		table.insert(out, v)
	end
	return out
end
return {
	inner = inner,
	outer = outer,
	chosen = chosen,
	tried = tried,
	fromVariable = fromVariable,
	nested = nested,
	drained = drained,
	drainedTry = drainedTry,
	typed = typed,
}
