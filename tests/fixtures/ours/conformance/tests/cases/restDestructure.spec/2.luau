-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function values()
			return TS.generator(function()
				coroutine.yield(1)
				coroutine.yield(2)
			end)
		end
		local source = values()
		local _own = source["@@iterator"]
		local _iterator = source
		if _own then
			_iterator = _own(source)
		end
		local _next = _iterator.next
		local _isMethod = rawget(_iterator, "next") == nil or next(_iterator, next(_iterator)) ~= nil
		local _result = if _isMethod then _next(_iterator) else _next()
		local _done = _result.done
		local first = if _done then nil else _result.value
		local _value
		if not _done then
			local _result_1 = if _isMethod then _next(_iterator) else _next()
			_done = _result_1.done
			_value = if _done then nil else _result_1.value
		end
		local second = _value
		local _value_1
		if not _done then
			local _result_1 = if _isMethod then _next(_iterator) else _next()
			_done = _result_1.done
			_value_1 = if _done then nil else _result_1.value
		end
		local missing = _value_1
		if missing == nil then
			missing = 7
		end
		if not _done then
			local _close = _iterator["return"]
			if _close ~= nil then
				_close(_iterator)
			end
		end
		assert(first == 1 and second == 2 and missing == 7)
		local assigned = 0
		local rest = {}
		local other = values()
		local _binding = other
		local _own_1 = _binding["@@iterator"]
		local _iterator_1 = _binding
		if _own_1 then
			_iterator_1 = _own_1(_binding)
		end
		local _next_1 = _iterator_1.next
		local _isMethod_1 = rawget(_iterator_1, "next") == nil or next(_iterator_1, next(_iterator_1)) ~= nil
		local _result_1 = if _isMethod_1 then _next_1(_iterator_1) else _next_1()
		local _done_1 = _result_1.done
		assigned = if _done_1 then nil else _result_1.value
		local _rest = {}
		if not _done_1 then
			local _length = 0
			while true do
				local _result_2 = if _isMethod_1 then _next_1(_iterator_1) else _next_1()
				if _result_2.done then
					break
				end
				_length += 1
				_rest[_length] = _result_2.value
			end
		end
		rest = _rest
		assert(assigned == 1 and #rest == 1 and rest[1] == 2)
	end
end
return {
	test = test,
}
