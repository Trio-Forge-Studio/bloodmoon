-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local count = 0
local bump = TS.async(function()
	count += 1
	return count
end)
local still = TS.async(function()
	return 1
end)
local function steps()
	return TS.generator(function()
		count += 1
		coroutine.yield(count)
	end)
end
local arrow = TS.async(function()
	count += 1
end)
local order = TS.async(function(p)
	local _exp = count
	use(_exp, bump(), count)
	local _exp_1 = count
	use(_exp_1, still(), count)
	local _exp_2 = count
	use(_exp_2, steps(), count)
	local _exp_3 = count
	use(_exp_3, arrow(), count)
	local _exp_4 = count
	use(_exp_4, TS.await(p), count)
	use(table_.n, TS.await(bump()), table_.n)
	local _left = count
	local sum = _left + (TS.await(bump())) + count
	local _array = { count, TS.await(bump()) }
	local _length = #_array
	local _array_1 = table_.list
	local _Length = #_array_1
	table.move(_array_1, 1, _Length, _length + 1, _array)
	_length += _Length
	_array[_length + 1] = count
	local list = _array
	local held = {
		a = count,
		b = TS.await(still()),
		c = table_.n,
	}
	table_.list[count + 1] = TS.await(bump())
	table_.n += TS.await(bump())
	local text = `{count}{TS.await(bump())}{table_.n}`
	local _condition = (TS.await(p)) > 1
	if _condition then
		local _left_1 = count
		_condition = _left_1 > (TS.await(bump()))
	end
	local picked = if _condition then count else TS.await(still())
	local _chain = (TS.await(TS.Promise.resolve(table_)))
	if _chain ~= nil then
		_chain = _chain.list[TS.await(still()) + 1]
	end
	local chain = _chain
	return { sum, #list, held.a, text, picked, chain }
end)
local function sent()
	return TS.generator(function()
		local _exp = count
		use(_exp, coroutine.yield(1), count)
		local _exp_1 = count
		local _next = sent().next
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
		use(_exp_1, _returnValue, count)
		local _exp_2 = count
		local _exp_3 = coroutine.yield(2)
		local _exp_4 = count
		local _next_1 = sent().next
		local _currentInput_1
		local _returnValue_1
		while true do
			local _result = _next_1(_currentInput_1)
			if _result.done then
				_returnValue_1 = _result.value
				break
			end
			_currentInput_1 = coroutine.yield(_result.value)
		end
		local list = { _exp_2, _exp_3, _exp_4, _returnValue_1 }
		table_.list[coroutine.yield(3) + 1] = coroutine.yield(4)
		table_.n += coroutine.yield(5)
		local _left = count
		return _left + (coroutine.yield(6)) + count + #list
	end)
end
return {
	order = order,
	sent = sent,
}
