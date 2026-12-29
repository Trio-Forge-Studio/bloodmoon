-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Iterators written by hand, and types made of the members of a generator.
local calls = 0
local ended = {
	next = function()
		calls += 1
		return {
			done = true,
			value = 99,
		}
	end,
	["@@iterator"] = function(self)
		return self
	end,
}
local _next = ended.next
local _result = _next()
local _done = _result.done
local one = if _done then nil else _result.value
if one == nil then
	one = 7
end
if not _done then
	local _result_1 = _next()
	_done = _result_1.done
end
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
local none = _rest
print(one, #none, calls)
local bare = {
	next = function()
		local _object = {}
		local _left = "value"
		local _original = calls
		calls += 1
		_object[_left] = _original
		return _object
	end,
	["@@iterator"] = function(self)
		return self
	end,
}
local _next_1 = bare.next
local _result_1 = _next_1()
local _done_1 = _result_1.done
local two = if _done_1 then nil else _result_1.value
local _value
if not _done_1 then
	local _result_2 = _next_1()
	_done_1 = _result_2.done
	_value = if _done_1 then nil else _result_2.value
end
local three = _value
print(two, three)
local function picked(source)
	local _own = source["@@iterator"]
	local _iterator = source
	if _own then
		_iterator = _own(source)
	end
	local _next_2 = _iterator.next
	local _result_2 = _next_2()
	local _done_2 = _result_2.done
	local first = if _done_2 then nil else _result_2.value
	local _rest_1 = {}
	if not _done_2 then
		local _length = 0
		while true do
			local _result_3 = _next_2()
			if _result_3.done then
				break
			end
			_length += 1
			_rest_1[_length] = _result_3.value
		end
	end
	local rest = _rest_1
	local assigned = 0
	local _binding = source
	local _own_1 = _binding["@@iterator"]
	local _iterator_1 = _binding
	if _own_1 then
		_iterator_1 = _own_1(_binding)
	end
	local _next_3 = _iterator_1.next
	local _result_3 = _next_3()
	local _done_3 = _result_3.done
	local _value_1
	if not _done_3 then
		local _result_4 = _next_3()
		_done_3 = _result_4.done
		_value_1 = if _done_3 then nil else _result_4.value
	end
	assigned = _value_1
	return { first, #rest, assigned }
end
local left = 5
local some = {
	next = function()
		local _object = {
			done = left == 0,
		}
		local _left = "value"
		local _result_2
		if left == 0 then
			_result_2 = -1
		else
			local _original = left
			left -= 1
			_result_2 = _original
		end
		_object[_left] = _result_2
		return _object
	end,
	["@@iterator"] = function(self)
		return self
	end,
}
local _binding = picked(some)
local of = _binding[1]
local more = _binding[2]
local last = _binding[3]
print(of, more, last)
return {
	picked = picked,
}
