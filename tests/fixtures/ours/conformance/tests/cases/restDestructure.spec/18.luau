-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function values()
			return TS.generator(function()
				coroutine.yield(3)
				coroutine.yield(4)
			end)
		end
		local source = values()
		local _own = source["@@iterator"]
		local _iterator = source
		if _own then
			_iterator = _own(source)
		end
		local _next = _iterator.next
		local _result = _next()
		local _done = _result.done
		local first = if _done then nil else _result.value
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
		assert(first == 3 and #rest == 1 and rest[1] == 4)
		local assigned = 0
		local other = values()
		local _binding = other
		local _own_1 = _binding["@@iterator"]
		local _iterator_1 = _binding
		if _own_1 then
			_iterator_1 = _own_1(_binding)
		end
		local _next_1 = _iterator_1.next
		local _result_1 = _next_1()
		local _done_1 = _result_1.done
		local _value
		if not _done_1 then
			local _result_2 = _next_1()
			_done_1 = _result_2.done
			_value = if _done_1 then nil else _result_2.value
		end
		assigned = _value
		assert(assigned == 4)
	end
end
return {
	test = test,
}
