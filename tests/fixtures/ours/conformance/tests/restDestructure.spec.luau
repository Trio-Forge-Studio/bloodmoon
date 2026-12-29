-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
return function()
	it("destructures IterableIterator sources through their next method", function()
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
	end)
	it("destructures structurally typed generators", function()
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
	end)
	it("resolves variadic tuple positions inside nested rest assignments", function()
		local source = { 1, { 42 }, { 99 } }
		local first = 0
		local value = 0
		local _binding = source
		first = _binding[1]
		local _binding_1 = table.move(_binding, 2, #_binding, 1, {})
		local _binding_2 = _binding_1[1]
		value = _binding_2[1]
		assert(first == 1 and value == 42)
		local _binding_3 = source
		first = _binding_3[1]
		local _binding_4 = table.move(_binding_3, 2, #_binding_3, 1, {})
		local _binding_5 = _binding_4[1]
		value = _binding_5[1]
		assert(first == 1 and value == 42)
		local _binding_6 = source
		first = _binding_6[1]
		local _binding_7 = table.move(_binding_6, 2, #_binding_6, 1, {})
		local _binding_8 = table.move(_binding_7, 2, #_binding_7, 1, {})
		local _binding_9 = _binding_8[1]
		value = _binding_9[1]
		assert(value == 99)
		local _binding_10 = { source }
		local _binding_11 = table.move(_binding_10, 1, #_binding_10, 1, {})
		local _binding_12 = _binding_11[1]
		local _binding_13 = _binding_12[2]
		value = _binding_13[1]
		assert(value == 42)
	end)
	it("resolves generic variadic tuple elements and unions inside nested rest", function()
		local function read(source)
			local value
			local _binding = source
			local _binding_1 = table.move(_binding, 2, #_binding, 1, {})
			local _binding_2 = _binding_1[1]
			value = _binding_2[1]
			return value
		end
		assert(read({ "prefix", { 42 } }) == 42)
		local function readUnion(source)
			local value = 0
			local _binding = source
			local _binding_1 = table.move(_binding, 2, #_binding, 1, {})
			local _binding_2 = _binding_1[1]
			value = _binding_2[1]
			return value
		end
		assert(readUnion({ "prefix", { 99 } }) == 99)
	end)
	it("keeps independent assignments inside expression spreads on their own source", function()
		local value = 0
		local source = { 42 }
		-- preserve unparenthesized assignments to exercise their immediate array and property parents
		-- prettier-ignore
		local _array = {}
		local _length = #_array
		local _binding = source
		value = _binding[1]
		local _array_1 = { _binding }
		table.move(_array_1, 1, #_array_1, _length + 1, _array)
		local arrays = _array
		assert(value == 42 and arrays[1] == source)
		-- prettier-ignore
		local _array_2 = {}
		local _length_1 = #_array_2
		local _object = {}
		local _left = "item"
		local _binding_1 = source
		value = _binding_1[1]
		_object[_left] = _binding_1
		local _array_3 = { _object }
		table.move(_array_3, 1, #_array_3, _length_1 + 1, _array_2)
		local properties = _array_2
		assert(value == 42 and properties[1].item == source)
		local object = {
			value = 99,
		}
		-- prettier-ignore
		local _array_4 = {}
		local _length_2 = #_array_4
		local _binding_2 = object
		value = _binding_2.value
		local _array_5 = { _binding_2 }
		table.move(_array_5, 1, #_array_5, _length_2 + 1, _array_4)
		local objects = _array_4
		assert(value == 99 and objects[1] == object)
		-- prettier-ignore
		local _array_6 = {}
		local _length_3 = #_array_6
		local _binding_3 = source
		value = _binding_3[1]
		local _array_7 = { { 1, _binding_3 } }
		table.move(_array_7, 1, #_array_7, _length_3 + 1, _array_6)
		local nested = _array_6
		assert(value == 42 and nested[1][2] == source)
	end)
	it("evaluates a computed rest key once", function()
		local calls = 0
		local function key()
			calls += 1
			return "a"
		end
		local _binding = {
			a = 1,
			b = 2,
		}
		local _key = key()
		local a = _binding[_key]
		local _rest = {}
		for _key_1, _value in _binding do
			if _key_1 ~= _key then
				_rest[_key_1] = _value
			end
		end
		local rest = _rest
		assert(calls == 1 and a == 1 and rest.b == 2)
	end)
	it("retains a computed exclusion key across defaults", function()
		local key = "a"
		local obj = {
			b = 2,
		}
		local function fallback()
			key = "b"
			return 10
		end
		local _key = key
		local a = obj[_key]
		if a == nil then
			a = fallback()
		end
		local _rest = {}
		for _key_1, _value in obj do
			if _key_1 ~= _key then
				_rest[_key_1] = _value
			end
		end
		local rest = _rest
		assert(rest.b == 2)
	end)
	it("retains a computed exclusion key across assignments", function()
		local key = "a"
		local rest
		local obj = {
			a = "b",
			b = "keep",
		}
		local _binding = obj
		local _key = key
		key = _binding[_key]
		local _rest = {}
		for _key_1, _value in _binding do
			if _key_1 ~= _key then
				_rest[_key_1] = _value
			end
		end
		rest = _rest
		assert(rest.b == "keep")
	end)
	it("retains the source before computed key prerequisites", function()
		local obj = {
			a = 1,
			b = 2,
		}
		local _binding = obj
		obj = {
			a = 10,
			b = 20,
		}
		local _ = obj
		local a = _binding.a
		local _rest = {}
		for _key, _value in _binding do
			if _key ~= "a" then
				_rest[_key] = _value
			end
		end
		local rest = _rest
		assert(a == 1 and rest.b == 2)
	end)
	it("evaluates a computed key before the assignment target", function()
		local events = {}
		local source = {
			a = 42,
		}
		local target = {
			value = 0,
		}
		local function key()
			table.insert(events, "key")
			return "a"
		end
		local function getTarget()
			table.insert(events, "target")
			return target
		end
		local rest
		local _binding = source
		local _key = key()
		getTarget().value = _binding[_key]
		local _rest = {}
		for _key_1, _value in _binding do
			if _key_1 ~= _key then
				_rest[_key_1] = _value
			end
		end
		rest = _rest
		assert(table.concat(events, ",") == "key,target")
	end)
	it("assigns object rest to a property", function()
		local target = {
			rest = {
				a = 0,
			},
		}
		local _binding = {
			a = 1,
		}
		local _rest = {}
		for _key, _value in _binding do
			_rest[_key] = _value
		end
		target.rest = _rest
		assert(target.rest.a == 1)
	end)
	it("assigns object rest to an element", function()
		local target = { {
			a = 0,
		} }
		local _binding = {
			a = 1,
		}
		local _rest = {}
		for _key, _value in _binding do
			_rest[_key] = _value
		end
		target[1] = _rest
		assert(target[1].a == 1)
	end)
	it("advances omitted Set bindings before rest", function()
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
		assert(#rest == 2)
	end)
	it("stops an exhausted Set before rest", function()
		local _binding = {
			[1] = true,
		}
		local _key
		_key = next(_binding, _key)
		local _done = _key == nil
		local _consumed = {}
		if _key ~= nil then
			_consumed[_key] = true
		end
		local first = _key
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
		local second = _value
		if second == nil then
			second = 9
		end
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
		assert(second == 9 and #rest == 0)
	end)
	it("stops an exhausted Map before rest", function()
		local _binding = {
			a = 1,
		}
		local _key
		local _value
		_key, _value = next(_binding, _key)
		local _done = _key == nil
		local _consumed = {}
		if _key ~= nil then
			_consumed[_key] = true
		end
		local first = if _done then nil else { _key, _value }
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
		local second = _value_1
		if second == nil then
			second = { "default", 9 }
		end
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value_2
				if _key ~= nil and _binding[_key] == nil then
					_key = nil
				end
				_key, _value_2 = next(_binding, _key)
				while _key ~= nil and _consumed[_key] do
					_key, _value_2 = next(_binding, _key)
				end
				if _key == nil then
					break
				end
				_length += 1
				_rest[_length] = { _key, _value_2 }
			end
		end
		local rest = _rest
		assert(#rest == 0)
		assert(second[1] == "default" and second[2] == 9)
	end)
	it("destructures an empty Set with a default and rest", function()
		local _binding = {}
		local _key
		_key = next(_binding, _key)
		local _done = _key == nil
		local _consumed = {}
		if _key ~= nil then
			_consumed[_key] = true
		end
		local first = _key
		if first == nil then
			first = 9
		end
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
		assert(first == 9 and #rest == 0)
	end)
	it("destructures an empty Map with a default and rest", function()
		local _binding = {}
		local _key
		local _value
		_key, _value = next(_binding, _key)
		local _done = _key == nil
		local _consumed = {}
		if _key ~= nil then
			_consumed[_key] = true
		end
		local first = if _done then nil else { _key, _value }
		if first == nil then
			first = { "default", 9 }
		end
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
		assert(#rest == 0)
		assert(first[1] == "default" and first[2] == 9)
	end)
	it("assigns into a nested array rest pattern", function()
		local first = 0
		local _binding = { 1, 2 }
		local _binding_1 = table.move(_binding, 1, #_binding, 1, {})
		first = _binding_1[1]
		assert(first == 1)
	end)
	it("offsets numeric object binding keys on arrays", function()
		local _binding = { 10, 20 }
		local first = _binding[1]
		local _rest = {}
		for _key, _value in _binding do
			if _key ~= 1 then
				_rest[_key] = _value
			end
		end
		local rest = _rest
		assert(first == 10)
	end)
	it("collects rest in a Map loop binding", function()
		for _k, _v in {
			a = 42,
		} do
			local _binding = { _k, _v }
			local key = _binding[1]
			local rest = table.move(_binding, 2, #_binding, 1, {})
			assert(rest[1] == 42)
		end
	end)
	it("collects rest in a Map loop assignment", function()
		local key = ""
		local rest
		for _k, _v in {
			a = 42,
		} do
			local _binding = { _k, _v }
			key = _binding[1]
			rest = table.move(_binding, 2, #_binding, 1, {})
			assert(key == "a" and rest[1] == 42)
		end
	end)
	it("collects rest in a tuple iterator loop binding", function()
		local _iterFunc = string.gmatch("ab", "(.)(.)")
		while true do
			local _binding = { _iterFunc() }
			if _binding[1] == nil then
				break
			end
			local first = _binding[1]
			local rest = table.move(_binding, 2, #_binding, 1, {})
			assert(rest[1] == "b")
		end
	end)
	it("initializes fixed tuple iterator rest bindings before every loop body", function()
		local iteration = 0
		local iterator = (function()
			iteration += 1
			if iteration <= 2 then
				return iteration, iteration + 10, iteration + 20
			end
			return nil, nil, nil
		end)
		local seen = {}
		for _element, _element_1, _element_2 in iterator do
			local _binding = { _element, _element_1, _element_2 }
			local first = _binding[1]
			local rest = table.move(_binding, 2, #_binding, 1, {})
			table.insert(seen, `{first}:{table.concat(rest, ",")}`)
			if first == 1 then
				continue
			end
			assert(first == 2 and rest[1] == 12 and rest[2] == 22)
		end
		assert(table.concat(seen, ";") == "1:11,21;2:12,22")
	end)
	it("initializes fixed tuple iterator object bindings before the loop body", function()
		local iteration = 0
		local iterator = (function()
			iteration += 1
			if iteration <= 2 then
				return iteration, { iteration + 10 }
			end
			return nil, nil
		end)
		local sum = 0
		for _element, _element_1 in iterator do
			local _binding = { _element, _element_1 }
			local first = _binding[1]
			local _binding_1 = _binding[2]
			local second = _binding_1[1]
			sum += first + second
		end
		assert(sum == 26)
	end)
	it("collects rest in a tuple iterator loop assignment", function()
		local first
		local rest
		local _iterFunc = string.gmatch("ab", "(.)(.)")
		while true do
			local _binding = { _iterFunc() }
			if _binding[1] == nil then
				break
			end
			first = _binding[1]
			rest = table.move(_binding, 2, #_binding, 1, {})
			assert(first == "a" and rest[1] == "b")
		end
	end)
	it("ignores generator completion values before rest", function()
		local function values()
			return TS.generator(function()
				coroutine.yield(1)
				return 99
			end)
		end
		local _binding = values()
		local _next = _binding.next
		local _result = _next()
		local _done = _result.done
		local a = if _done then nil else _result.value
		local _value
		if not _done then
			local _result_1 = _next()
			_done = _result_1.done
			_value = if _done then nil else _result_1.value
		end
		local b = _value
		if b == nil then
			b = 7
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
		local rest = _rest
		assert(b == 7 and #rest == 0)
	end)
	it("retains a generator that rebinds its source", function()
		local iterator
		local other
		local function values()
			return TS.generator(function()
				iterator = other()
				coroutine.yield(1)
				coroutine.yield(2)
				return 0
			end)
		end
		function other()
			return TS.generator(function()
				coroutine.yield(9)
				return 0
			end)
		end
		iterator = values()
		local _binding = iterator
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
		assert(a == 1 and rest[1] == 2)
	end)
	it("preserves undefined positions in generator rest", function()
		local function values()
			return TS.generator(function()
				coroutine.yield(nil)
				coroutine.yield(2)
			end)
		end
		local _binding = values()
		local _next = _binding.next
		local _rest = {}
		local _length = 0
		while true do
			local _result = _next()
			if _result.done then
				break
			end
			_length += 1
			_rest[_length] = _result.value
		end
		local rest = _rest
		assert(rest[1] == nil and rest[2] == 2)
	end)
	it("stops advancing a completed generator", function()
		local calls = 0
		local iterator = {
			next = function()
				calls += 1
				return {
					done = true,
					value = 99,
				}
			end,
		}
		local _next = iterator.next
		local _result = _next()
		local _done = _result.done
		local first = if _done then nil else _result.value
		if first == nil then
			first = 7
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
		local rest = _rest
		assert(first == 7 and calls == 1)
	end)
	it("advances omitted Map bindings before rest", function()
		local _binding = {
			a = 1,
			b = 2,
		}
		local _key
		_key = next(_binding, _key)
		local _done = _key == nil
		local _consumed = {}
		if _key ~= nil then
			_consumed[_key] = true
		end
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value
				if _key ~= nil and _binding[_key] == nil then
					_key = nil
				end
				_key, _value = next(_binding, _key)
				while _key ~= nil and _consumed[_key] do
					_key, _value = next(_binding, _key)
				end
				if _key == nil then
					break
				end
				_length += 1
				_rest[_length] = { _key, _value }
			end
		end
		local rest = _rest
		assert(#rest == 1)
	end)
	it("advances omitted Set assignment elements before rest", function()
		local rest
		local _binding = {
			[1] = true,
			[2] = true,
		}
		local _key
		_key = next(_binding, _key)
		local _done = _key == nil
		local _consumed = {}
		if _key ~= nil then
			_consumed[_key] = true
		end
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
		rest = _rest
		assert(#rest == 1)
	end)
	it("evaluates a rest destination before copying the array", function()
		local source = { 1, 2, 3 }
		local target = {
			rest = {},
		}
		local function getTarget()
			table.insert(source, 4)
			return target
		end
		local _binding = source
		getTarget().rest = table.move(_binding, 1, #_binding, 1, {})
		assert(#target.rest == 4)
	end)
	it("keeps rest prerequisites in a skipped branch", function()
		local calls = 0
		local iterator = (function()
			calls += 1
			return nil
		end)
		local rest = {}
		local _condition = false
		if _condition then
			local _binding = iterator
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
			rest = _rest
			_condition = _binding
		end
		local result = _condition
		assert(calls == 0)
	end)
	it("collects array rest separately on every loop iteration", function()
		local total = 0
		for _, _binding in { { 1, 2 }, { 3, 4, 5 } } do
			local first = _binding[1]
			local rest = table.move(_binding, 2, #_binding, 1, {})
			total += #rest
		end
		assert(total == 3)
	end)
	it("collects object rest separately on every loop iteration", function()
		local total = 0
		for _, _binding in { {
			a = 1,
			b = 2,
		}, {
			a = 3,
			b = 4,
		} } do
			local a = _binding.a
			local _rest = {}
			for _key, _value in _binding do
				if _key ~= "a" then
					_rest[_key] = _value
				end
			end
			local rest = _rest
			total += rest.b
		end
		assert(total == 6)
	end)
	it("supports nested rest parameters", function()
		local function read(...)
			local _param = { ... }
			local first = _param[1]
			local rest = table.move(_param, 2, #_param, 1, {})
			return rest
		end
		local rest = read(1, 2, 3)
		assert(rest[1] == 2 and rest[2] == 3)
	end)
	it("preserves source types and tuple positions through nested rest assignments", function()
		local first = 0
		local second = 0
		local tail = {}
		local value = 0
		local _binding = { 1, { 2, 3 }, {
			value = 4,
		} }
		first = _binding[1]
		local _binding_1 = table.move(_binding, 2, #_binding, 1, {})
		local _binding_2 = _binding_1[1]
		second = _binding_2[1]
		tail = table.move(_binding_2, 2, #_binding_2, 1, {})
		local _binding_3 = _binding_1[2]
		value = _binding_3.value
		assert(first == 1 and second == 2 and tail[1] == 3 and value == 4)
		local _binding_4 = { { 5, 6 } }
		local _binding_5 = table.move(_binding_4, 1, #_binding_4, 1, {})
		local _binding_6 = _binding_5[1]
		first = _binding_6[1]
		second = _binding_6[2]
		assert(first == 5 and second == 6)
		local _binding_7 = { 7, 8 }
		local _binding_8 = table.move(_binding_7, 1, #_binding_7, 1, {})
		first = _binding_8[1]
		second = _binding_8["1" + 1]
		assert(first == 7 and second == 8)
	end)
	it("supports nested rest assignments from every iterable representation", function()
		local value = 0
		local tail = {}
		local _binding = {
			[1] = true,
		}
		local _key
		local _rest = {}
		local _length = 0
		while true do
			_key = next(_binding, _key)
			if _key == nil then
				break
			end
			_length += 1
			_rest[_length] = _key
		end
		local _binding_1 = _rest
		value = _binding_1[1]
		tail = table.move(_binding_1, 2, #_binding_1, 1, {})
		assert(value == 1 and #tail == 0)
		local key = ""
		local _binding_2 = {
			key = 2,
		}
		local _key_1
		local _rest_1 = {}
		local _length_1 = 0
		while true do
			local _value
			_key_1, _value = next(_binding_2, _key_1)
			if _key_1 == nil then
				break
			end
			_length_1 += 1
			_rest_1[_length_1] = { _key_1, _value }
		end
		local _binding_3 = _rest_1
		local _binding_4 = _binding_3[1]
		key = _binding_4[1]
		value = _binding_4[2]
		assert(key == "key" and value == 2)
		local function values()
			return TS.generator(function()
				coroutine.yield(3)
				return 99
			end)
		end
		local _binding_5 = values()
		local _next = _binding_5.next
		local _rest_2 = {}
		local _length_2 = 0
		while true do
			local _result = _next()
			if _result.done then
				break
			end
			_length_2 += 1
			_rest_2[_length_2] = _result.value
		end
		local _binding_6 = _rest_2
		value = _binding_6[1]
		assert(value == 3)
		local _binding_7 = "🍓a"
		local _matcher = string.gmatch(_binding_7, utf8.charpattern)
		local _rest_3 = {}
		for _char in _matcher do
			table.insert(_rest_3, _char)
		end
		local _binding_8 = _rest_3
		key = _binding_8[1]
		assert(key == "🍓")
		local _binding_9 = string.gmatch("a,b", "[^,]+")
		local _rest_4 = {}
		local _length_3 = 0
		while true do
			local _value = { _binding_9() }
			if _value[1] == nil then
				break
			end
			_length_3 += 1
			_rest_4[_length_3] = _value
		end
		local _binding_10 = _rest_4
		local _binding_11 = _binding_10[1]
		key = _binding_11[1]
		assert(key == "a")
	end)
	it("resolves computed source properties inside nested rest patterns", function()
		local source = { {
			a = { 42 },
		} }
		local key = "a"
		local value = 0
		local _binding = source
		local _binding_1 = table.move(_binding, 1, #_binding, 1, {})
		local _binding_2 = _binding_1[1]
		local _key = key
		local _binding_3 = _binding_2[_key]
		value = _binding_3[1]
		assert(value == 42)
		local numeric = { {
			[7] = { 99 },
		} }
		local index = 7
		local _binding_4 = numeric
		local _binding_5 = table.move(_binding_4, 1, #_binding_4, 1, {})
		local _binding_6 = _binding_5[1]
		local _key_1 = index
		local _binding_7 = _binding_6[_key_1]
		value = _binding_7[1]
		assert(value == 99)
	end)
	it("evaluates nested rest defaults once after consuming the source", function()
		local value = 0
		local rest = {}
		local values = { nil }
		local _binding = values
		local _binding_1 = table.move(_binding, 1, #_binding, 1, {})
		local _binding_2 = _binding_1[1]
		if _binding_2 == nil then
			_binding_2 = { 42, 99 }
		end
		value = _binding_2[1]
		rest = table.move(_binding_2, 2, #_binding_2, 1, {})
		assert(value == 42 and rest[1] == 99)
	end)
	it("preserves falsy Set and Map keys through omitted and exhausted bindings", function()
		for _, key in { false, 0, "" } do
			local _binding = {
				[key] = true,
			}
			local _key
			_key = next(_binding, _key)
			local _done = _key == nil
			local _consumed = {}
			if _key ~= nil then
				_consumed[_key] = true
			end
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
			local following = _value
			if following == nil then
				following = "fallback"
			end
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
			assert(following == "fallback" and #rest == 0)
			local _binding_1 = {
				[key] = 1,
			}
			local _key_1
			_key_1 = next(_binding_1, _key_1)
			local _done_1 = _key_1 == nil
			local _consumed_1 = {}
			if _key_1 ~= nil then
				_consumed_1[_key_1] = true
			end
			local _value_1
			if not _done_1 then
				local _value_2
				if _key_1 ~= nil and _binding_1[_key_1] == nil then
					_key_1 = nil
				end
				_key_1, _value_2 = next(_binding_1, _key_1)
				while _key_1 ~= nil and _consumed_1[_key_1] do
					_key_1, _value_2 = next(_binding_1, _key_1)
				end
				_done_1 = _key_1 == nil
				_value_1 = if _done_1 then nil else { _key_1, _value_2 }
			end
			if _key_1 ~= nil then
				_consumed_1[_key_1] = true
			end
			local pair = _value_1
			if pair == nil then
				pair = { "fallback", 9 }
			end
			local _rest_1 = {}
			if not _done_1 then
				local _length = 0
				while true do
					local _value_2
					if _key_1 ~= nil and _binding_1[_key_1] == nil then
						_key_1 = nil
					end
					_key_1, _value_2 = next(_binding_1, _key_1)
					while _key_1 ~= nil and _consumed_1[_key_1] do
						_key_1, _value_2 = next(_binding_1, _key_1)
					end
					if _key_1 == nil then
						break
					end
					_length += 1
					_rest_1[_length] = { _key_1, _value_2 }
				end
			end
			local entries = _rest_1
			assert(pair[1] == "fallback" and #entries == 0)
		end
	end)
	it("collects SharedTable rest and stops after exhaustion", function()
		local source = SharedTable.new()
		source.a = 1
		source.b = 2
		local _iterable = source
		local _iterator = coroutine.wrap(function()
			for _key, _value in _iterable do
				coroutine.yield(_key, _value)
			end
		end)
		local _value = { _iterator() }
		local _done = _value[1] == nil
		local first = if _done then nil else _value
		local _rest = {}
		if not _done then
			local _length = 0
			while true do
				local _value_1 = { _iterator() }
				if _value_1[1] == nil then
					break
				end
				_length += 1
				_rest[_length] = _value_1
			end
		end
		local rest = _rest
		assert(#rest == 1 and first[1] ~= rest[1][1])
		assert(source[first[1]] == first[2] and source[rest[1][1]] == rest[1][2])
		local _iterable_1 = source
		local _iterator_1 = coroutine.wrap(function()
			for _key, _value_1 in _iterable_1 do
				coroutine.yield(_key, _value_1)
			end
		end)
		local _value_1 = _iterator_1()
		local _done_1 = _value_1 == nil
		if not _done_1 then
			local _value_2 = _iterator_1()
			_done_1 = _value_2 == nil
		end
		local _value_2
		if not _done_1 then
			local _value_3 = { _iterator_1() }
			_done_1 = _value_3[1] == nil
			_value_2 = if _done_1 then nil else _value_3
		end
		local missing = _value_2
		if missing == nil then
			missing = { "default", 9 }
		end
		local _rest_1 = {}
		if not _done_1 then
			local _length = 0
			while true do
				local _value_3 = { _iterator_1() }
				if _value_3[1] == nil then
					break
				end
				_length += 1
				_rest_1[_length] = _value_3
			end
		end
		local empty = _rest_1
		assert(missing[1] == "default" and #empty == 0)
		local _iterable_2 = source
		local _iterator_2 = coroutine.wrap(function()
			for _key, _value_3 in _iterable_2 do
				coroutine.yield(_key, _value_3)
			end
		end)
		local _rest_2 = {}
		local _length = 0
		while true do
			local _value_3 = { _iterator_2() }
			if _value_3[1] == nil then
				break
			end
			_length += 1
			_rest_2[_length] = _value_3
		end
		local all = _rest_2
		assert(#all == 2)
		local assignment = {}
		local _binding = source
		local _iterable_3 = _binding
		local _iterator_3 = coroutine.wrap(function()
			for _key, _value_3 in _iterable_3 do
				coroutine.yield(_key, _value_3)
			end
		end)
		local _value_3 = _iterator_3()
		local _done_2 = _value_3 == nil
		local _rest_3 = {}
		if not _done_2 then
			local _length_1 = 0
			while true do
				local _value_4 = { _iterator_3() }
				if _value_4[1] == nil then
					break
				end
				_length_1 += 1
				_rest_3[_length_1] = _value_4
			end
		end
		assignment = _rest_3
		assert(#assignment == 1)
		local a = source.a
		local _rest_4 = {}
		for _key, _value_4 in source do
			if _key ~= "a" then
				_rest_4[_key] = _value_4
			end
		end
		local objectRest = _rest_4
		assert(a == 1 and objectRest.b == 2)
	end)
	it("creates independent plain objects with zero, one, or multiple exclusions", function()
		local source = setmetatable({
			a = 1,
			b = 2,
			c = 3,
		}, {})
		local _rest = {}
		for _key, _value in source do
			_rest[_key] = _value
		end
		local all = _rest
		local a = source.a
		local _rest_1 = {}
		for _key, _value in source do
			if _key ~= "a" then
				_rest_1[_key] = _value
			end
		end
		local tail = _rest_1
		local first = source.a
		local second = source.b
		local _rest_2 = {}
		local _extracted = {
			a = true,
			b = true,
		}
		for _key, _value in source do
			if not _extracted[_key] then
				_rest_2[_key] = _value
			end
		end
		local last = _rest_2
		assert(all ~= source and getmetatable(all) == nil)
		assert(all.a == 1 and tail.b == 2 and last.c == 3)
		assert(tail.a == nil)
		assert(last.b == nil)
	end)
	it("captures object rest destinations before copying", function()
		local source = {
			a = 1,
			b = 2,
		}
		local target = { {
			a = 0,
			b = 0,
		} }
		local calls = 0
		local function index()
			calls += 1
			source.b = 42
			return 0
		end
		local _binding = source
		local _index = index() + 1
		local _rest = {}
		for _key, _value in _binding do
			_rest[_key] = _value
		end
		target[_index] = _rest
		assert(calls == 1 and target[1].b == 42)
	end)
	it("does not write a destructuring default before evaluating it", function()
		local value = 42
		local rest = {}
		local _binding = {}
		local _binding_1 = _binding.value
		if _binding_1 == nil then
			_binding_1 = value
		end
		value = _binding_1
		local _rest = {}
		for _key, _value in _binding do
			if _key ~= "value" then
				_rest[_key] = _value
			end
		end
		rest = _rest
		assert(value == 42)
	end)
	it("resolves named, numeric, and union keys in nested rest source paths", function()
		local value = 0
		local source = { {
			a = { 1 },
			b = { 2 },
			[7] = { 3 },
		} }
		local _binding = source
		local _binding_1 = table.move(_binding, 1, #_binding, 1, {})
		local _binding_2 = _binding_1[1]
		local _binding_3 = _binding_2.a
		value = _binding_3[1]
		assert(value == 1)
		local _binding_4 = source
		local _binding_5 = table.move(_binding_4, 1, #_binding_4, 1, {})
		local _binding_6 = _binding_5[1]
		local _binding_7 = _binding_6[7]
		value = _binding_7[1]
		assert(value == 3)
		for _, key in { "a", "b" } do
			local _binding_8 = source
			local _binding_9 = table.move(_binding_8, 1, #_binding_8, 1, {})
			local _binding_10 = _binding_9[1]
			local _key = key
			local _binding_11 = _binding_10[_key]
			value = _binding_11[1]
			assert(value == source[1][key][1])
		end
		local _binding_8 = { { 42 } }
		local _binding_9 = table.move(_binding_8, 1, #_binding_8, 1, {})
		local _binding_10 = _binding_9[1]
		value = _binding_10[1]
		assert(value == 42)
	end)
	it("preserves optional nested source types through rest defaults", function()
		local value = 0
		local arrays = { { 1 }, nil }
		local _binding = arrays
		local _binding_1 = table.move(_binding, 1, #_binding, 1, {})
		local _binding_2 = _binding_1[1]
		if _binding_2 == nil then
			_binding_2 = { 9 }
		end
		value = _binding_2[1]
		assert(value == 1)
		local _binding_3 = arrays
		local _binding_4 = table.move(_binding_3, 2, #_binding_3, 1, {})
		local _binding_5 = _binding_4[1]
		if _binding_5 == nil then
			_binding_5 = { 9 }
		end
		value = _binding_5[1]
		assert(value == 9)
		local objects = { {
			item = { 2 },
		}, {} }
		local _binding_6 = objects
		local _binding_7 = table.move(_binding_6, 1, #_binding_6, 1, {})
		local _binding_8 = _binding_7[1]
		local _binding_9 = _binding_8.item
		if _binding_9 == nil then
			_binding_9 = { 9 }
		end
		value = _binding_9[1]
		assert(value == 2)
		local _binding_10 = objects
		local _binding_11 = table.move(_binding_10, 2, #_binding_10, 1, {})
		local _binding_12 = _binding_11[1]
		local _binding_13 = _binding_12.item
		if _binding_13 == nil then
			_binding_13 = { 9 }
		end
		value = _binding_13[1]
		assert(value == 9)
	end)
	it("spreads empty objects in binding and assignment patterns", function()
		local source = {}
		local _rest = {}
		for _key, _value in source do
			_rest[_key] = _value
		end
		local copy = _rest
		local assigned = {}
		local _binding = source
		local _rest_1 = {}
		for _key, _value in _binding do
			_rest_1[_key] = _value
		end
		assigned = _rest_1
		assert(copy ~= source and assigned ~= source)
	end)
	it("reads generator completion state once per step", function()
		local reads = 0
		local calls = 0
		local iterator = {
			next = function()
				calls += 1
				return setmetatable({
					value = calls,
				}, {
					__index = function()
						reads += 1
						return calls > 1
					end,
				})
			end,
		}
		local _next = iterator.next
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
		assert(first == 1 and #rest == 0 and reads == 2)
	end)
	it("evaluates independent destructuring assignments inside a nested rest default", function()
		local value = 0
		local fallback = 0
		local source = {}
		local _binding = source
		local _binding_1 = table.move(_binding, 1, #_binding, 1, {})
		local _binding_2 = _binding_1[1]
		if _binding_2 == nil then
			local _binding_3 = { 42 }
			fallback = _binding_3[1]
			_binding_2 = { fallback }
		end
		value = _binding_2[1]
		assert(value == 42 and fallback == 42)
	end)
	it("collects scalar iterator rest like ordinary array spread", function()
		local function values()
			local value = 0
			return function()
				value += 1
				return if value <= 3 then value else nil
			end
		end
		local _binding = values()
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
		local rest = _rest
		local _array = {}
		local _length_1 = #_array
		for _result in values() do
			_length_1 += 1
			_array[_length_1] = _result
		end
		local spread = _array
		assert(table.concat(rest, ",") == "1,2,3" and table.concat(rest, ",") == table.concat(spread, ","))
	end)
	it("collects Set and Map rest after destinations clear and repopulate the source", function()
		local source = {
			[1] = true,
			[2] = true,
		}
		local first = 0
		local target = {
			rest = {},
		}
		local function destination()
			table.clear(source)
			source[42] = true
			return target
		end
		local _binding = source
		local _key
		_key = next(_binding, _key)
		local _done = _key == nil
		local _consumed = {}
		if _key ~= nil then
			_consumed[_key] = true
		end
		first = _key
		local _exp = destination()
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
		_exp.rest = _rest
		assert(#target.rest == 1 and target.rest[1] == 42)
		local map = {
			[1] = 10,
			[2] = 20,
		}
		local pair
		local mapTarget = {
			rest = {},
		}
		local function mapDestination()
			table.clear(map)
			map[42] = 99
			return mapTarget
		end
		local _binding_1 = map
		local _key_1
		local _value
		_key_1, _value = next(_binding_1, _key_1)
		local _done_1 = _key_1 == nil
		local _consumed_1 = {}
		if _key_1 ~= nil then
			_consumed_1[_key_1] = true
		end
		pair = if _done_1 then nil else { _key_1, _value }
		local _exp_1 = mapDestination()
		local _rest_1 = {}
		if not _done_1 then
			local _length = 0
			while true do
				local _value_1
				if _key_1 ~= nil and _binding_1[_key_1] == nil then
					_key_1 = nil
				end
				_key_1, _value_1 = next(_binding_1, _key_1)
				while _key_1 ~= nil and _consumed_1[_key_1] do
					_key_1, _value_1 = next(_binding_1, _key_1)
				end
				if _key_1 == nil then
					break
				end
				_length += 1
				_rest_1[_length] = { _key_1, _value_1 }
			end
		end
		_exp_1.rest = _rest_1
		assert(#mapTarget.rest == 1 and mapTarget.rest[1][1] == 42 and mapTarget.rest[1][2] == 99)
	end)
	it("does not repeat consumed keys when a collection cursor is removed", function()
		local source = {
			[1] = true,
			[2] = true,
			[3] = true,
			[4] = true,
		}
		local first = 0
		local second = 0
		local target = {
			rest = {},
		}
		local function destination()
			source[second] = nil
			return target
		end
		local _binding = source
		local _key
		_key = next(_binding, _key)
		local _done = _key == nil
		local _consumed = {}
		if _key ~= nil then
			_consumed[_key] = true
		end
		first = _key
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
		second = _value
		local _exp = destination()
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
		_exp.rest = _rest
		assert(#target.rest == 2)
		assert(not (table.find(target.rest, first) ~= nil) and not (table.find(target.rest, second) ~= nil))
		local map = {
			[1] = 10,
			[2] = 20,
			[3] = 30,
			[4] = 40,
		}
		local firstPair
		local secondPair
		local mapTarget = {
			rest = {},
		}
		local function mapDestination()
			map[secondPair[1]] = nil
			return mapTarget
		end
		local _binding_1 = map
		local _key_1
		local _value_1
		_key_1, _value_1 = next(_binding_1, _key_1)
		local _done_1 = _key_1 == nil
		local _consumed_1 = {}
		if _key_1 ~= nil then
			_consumed_1[_key_1] = true
		end
		firstPair = if _done_1 then nil else { _key_1, _value_1 }
		local _value_2
		if not _done_1 then
			local _value_3
			if _key_1 ~= nil and _binding_1[_key_1] == nil then
				_key_1 = nil
			end
			_key_1, _value_3 = next(_binding_1, _key_1)
			while _key_1 ~= nil and _consumed_1[_key_1] do
				_key_1, _value_3 = next(_binding_1, _key_1)
			end
			_done_1 = _key_1 == nil
			_value_2 = if _done_1 then nil else { _key_1, _value_3 }
		end
		if _key_1 ~= nil then
			_consumed_1[_key_1] = true
		end
		secondPair = _value_2
		local _exp_1 = mapDestination()
		local _rest_1 = {}
		if not _done_1 then
			local _length = 0
			while true do
				local _value_3
				if _key_1 ~= nil and _binding_1[_key_1] == nil then
					_key_1 = nil
				end
				_key_1, _value_3 = next(_binding_1, _key_1)
				while _key_1 ~= nil and _consumed_1[_key_1] do
					_key_1, _value_3 = next(_binding_1, _key_1)
				end
				if _key_1 == nil then
					break
				end
				_length += 1
				_rest_1[_length] = { _key_1, _value_3 }
			end
		end
		_exp_1.rest = _rest_1
		assert(#mapTarget.rest == 2)
		for _, _binding_2 in mapTarget.rest do
			local key = _binding_2[1]
			local value = _binding_2[2]
			assert(key ~= firstPair[1] and key ~= secondPair[1] and map[key] == value)
		end
	end)
	it("resolves numeric-string keys inside nested rest assignments", function()
		local value = 0
		local key = "0"
		local source = { { 42 }, { 99 } }
		local _binding = source
		local _binding_1 = table.move(_binding, 1, #_binding, 1, {})
		local _key = key
		local _binding_2 = _binding_1[_key + 1]
		value = _binding_2[1]
		assert(value == 42)
		key = "1"
		local _binding_3 = source
		local _binding_4 = table.move(_binding_3, 1, #_binding_3, 1, {})
		local _key_1 = key
		local _binding_5 = _binding_4[_key_1 + 1]
		value = _binding_5[1]
		assert(value == 99)
	end)
	it("excludes consumed tuple positions from dynamically indexed rest types", function()
		local value = 0
		local key = 0
		local _binding = { 1, { 42 } }
		local _binding_1 = table.move(_binding, 2, #_binding, 1, {})
		local _key = key
		local _binding_2 = _binding_1[_key + 1]
		value = _binding_2[1]
		assert(value == 42)
		local optional = { 1 }
		local _binding_3 = optional
		local _binding_4 = table.move(_binding_3, 2, #_binding_3, 1, {})
		local _key_1 = key
		local _binding_5 = _binding_4[_key_1 + 1]
		if _binding_5 == nil then
			_binding_5 = { 99 }
		end
		value = _binding_5[1]
		assert(value == 99)
		local function read(source)
			local _binding_6 = source
			local _binding_7 = table.move(_binding_6, 2, #_binding_6, 1, {})
			local _key_2 = key
			local _binding_8 = _binding_7[_key_2 + 1]
			value = _binding_8[1]
			return value
		end
		assert(read({ 1, { 42 } }) == 42 and read({ "prefix", { 99 } }) == 99)
	end)
	it("retains variadic tuple elements after consuming part of the tail", function()
		local value = 0
		local key = 0
		local source = { 1, { 42 }, { 99 } }
		local _binding = source
		local _binding_1 = table.move(_binding, 3, #_binding, 1, {})
		local _key = key
		local _binding_2 = _binding_1[_key + 1]
		value = _binding_2[1]
		assert(value == 99)
		local _binding_3 = source
		local _binding_4 = table.move(_binding_3, 2, #_binding_3, 1, {})
		local _binding_5 = table.move(_binding_4, 2, #_binding_4, 1, {})
		local _key_1 = key
		local _binding_6 = _binding_5[_key_1 + 1]
		value = _binding_6[1]
		assert(value == 99)
		local function read(source)
			local _binding_7 = source
			local _binding_8 = table.move(_binding_7, 2, #_binding_7, 1, {})
			local _key_2 = key
			local _binding_9 = _binding_8[_key_2 + 1]
			value = _binding_9[1]
			return value
		end
		assert(read({ 1, { 42 } }) == 42)
	end)
end
