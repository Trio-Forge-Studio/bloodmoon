-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `yield*` goes through whatever `for ... of` goes through in JavaScript: roblox-ts reads `next` from the value itself, which only
-- a generator has. Each is tried apart, as Luau has no `Symbol` either, and a class that names one can't be made.
-- Prints what `f` gives, or that it threw.
local function show(name, f)
	local ok, value = pcall(f)
	print(name, if ok then value else "threw")
end
-- What `from` gives, no more than nine times, and what it returns.
local function all(from)
	local texts = {}
	do
		local turn = from.next()
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				turn = from.next()
			else
				_shouldIncrement = true
			end
			if not (#texts < 9) then
				break
			end
			table.insert(texts, if not turn.done then `{turn.value}` elseif turn.value == nil then "end" else `end {turn.value}`)
			if turn.done then
				break
			end
		end
	end
	return table.concat(texts, " ")
end
show("a list", function()
	return all((function()
		return TS.generator(function()
			for _, _v in { 3, 1, 2 } do
				coroutine.yield(_v)
			end
			return "of list"
		end)
	end)())
end)
show("an empty list", function()
	return all((function()
		return TS.generator(function()
			coroutine.yield("first")
			for _, _v in {} do
				coroutine.yield(_v)
			end
			coroutine.yield("last")
		end)
	end)())
end)
show("the value of one", function()
	return all((function()
		return TS.generator(function()
			for _, _v in { "a" } do
				coroutine.yield(_v)
			end
			local none = nil
			return none == nil
		end)
	end)())
end)
show("a list that grows", function()
	local list = { 1 }
	return all((function()
		return TS.generator(function()
			for _, _v in list do
				coroutine.yield(_v)
			end
		end)
	end)()) .. ", " .. all((function()
		return TS.generator(function()
			for _, n in { 5, 6 } do
				table.insert(list, n)
				for _1, _v in list do
					coroutine.yield(_v)
				end
			end
		end)
	end)())
end)
show("a set", function()
	return all((function()
		return TS.generator(function()
			for _v in {
				only = true,
			} do
				coroutine.yield(_v)
			end
		end)
	end)())
end)
show("a map", function()
	return all((function()
		return TS.generator(function()
			local function entries()
				return TS.generator(function()
					for _k, _v in {
						key = 7,
					} do
						coroutine.yield({ _k, _v })
					end
				end)
			end
			for _result in entries().next do
				if _result.done then
					break
				end
				local _binding = _result.value
				local key = _binding[1]
				local value = _binding[2]
				coroutine.yield(`{key}={value}`)
			end
		end)
	end)())
end)
show("a string", function()
	return all((function()
		return TS.generator(function()
			for _char in string.gmatch("aéz", utf8.charpattern) do
				coroutine.yield(_char)
			end
		end)
	end)())
end)
show("an empty string", function()
	return all((function()
		return TS.generator(function()
			for _char in string.gmatch("", utf8.charpattern) do
				coroutine.yield(_char)
			end
		end)
	end)())
end)
show("a function that is gone through", function()
	return all((function()
		return TS.generator(function()
			for _result in calls do
				coroutine.yield(_result)
			end
		end)
	end)())
end)
show("one that gives several values", function()
	return all((function()
		return TS.generator(function()
			local function each()
				return TS.generator(function()
					local _iterFunc = pairsOf
					while true do
						local _results = { _iterFunc() }
						if _results[1] == nil then
							break
						end
						coroutine.yield(_results)
					end
				end)
			end
			for _result in each().next do
				if _result.done then
					break
				end
				local _binding = _result.value
				local name = _binding[1]
				local n = _binding[2]
				coroutine.yield(`{name}{n}`)
			end
		end)
	end)())
end)
show("a generator", function()
	local function inner()
		return TS.generator(function()
			local got = coroutine.yield(1)
			return `sent {got}`
		end)
	end
	local outer = (function()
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
	end)()
	outer.next("")
	return outer.next("this").value
end)
show("an iterator of its own", function()
	local Bag
	do
		Bag = setmetatable({}, {
			__tostring = function()
				return "Bag"
			end,
		})
		Bag.__index = Bag
		function Bag.new(...)
			local self = setmetatable({}, Bag)
			return self:constructor(...) or self
		end
		function Bag:constructor(items)
			self.items = items
		end
		Bag["@@iterator"] = function(self)
			return TS.generator(function()
				for _, item in self.items do
					coroutine.yield(item)
				end
				return #self.items
			end)
		end
	end
	return all((function()
		return TS.generator(function()
			local _iterable = Bag.new({ "x", "y" })
			local _next = _iterable["@@iterator"](_iterable).next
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
	end)())
end)
show("one from a base, two levels up", function()
	local First
	do
		First = setmetatable({}, {
			__tostring = function()
				return "First"
			end,
		})
		First.__index = First
		function First.new(...)
			local self = setmetatable({}, First)
			return self:constructor(...) or self
		end
		function First:constructor(name)
			self.name = name
		end
		First["@@iterator"] = function(self)
			return TS.generator(function()
				coroutine.yield(self.name)
				return "done"
			end)
		end
	end
	local Second
	do
		local super = First
		Second = setmetatable({}, {
			__tostring = function()
				return "Second"
			end,
			__index = super,
		})
		Second.__index = Second
		function Second.new(...)
			local self = setmetatable({}, Second)
			return self:constructor(...) or self
		end
		function Second:constructor(...)
			super.constructor(self, ...)
		end
	end
	local Third
	do
		local super = Second
		Third = setmetatable({}, {
			__tostring = function()
				return "Third"
			end,
			__index = super,
		})
		Third.__index = Third
		function Third.new(...)
			local self = setmetatable({}, Third)
			return self:constructor(...) or self
		end
		function Third:constructor(...)
			super.constructor(self, ...)
		end
	end
	return all((function()
		return TS.generator(function()
			local _iterable = Third.new("third")
			local _next = _iterable["@@iterator"](_iterable).next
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
	end)())
end)
show("one in place of the base's", function()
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
		function Base:constructor()
		end
		Base["@@iterator"] = function(self)
			return TS.generator(function()
				coroutine.yield("base")
				return "of base"
			end)
		end
	end
	local Own
	do
		local super = Base
		Own = setmetatable({}, {
			__tostring = function()
				return "Own"
			end,
			__index = super,
		})
		Own.__index = Own
		function Own.new(...)
			local self = setmetatable({}, Own)
			return self:constructor(...) or self
		end
		function Own:constructor(...)
			super.constructor(self, ...)
		end
		Own["@@iterator"] = function(self)
			return TS.generator(function()
				coroutine.yield("own")
				local _next = super["@@iterator"](self).next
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
				return `own and {_returnValue}`
			end)
		end
	end
	return all((function()
		return TS.generator(function()
			local _iterable = Own.new()
			local _own = _iterable["@@iterator"]
			local _iterator = _iterable
			if _own then
				_iterator = _own(_iterable)
			end
			local _next = _iterator.next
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
	end)()) .. ", " .. all((function()
		return TS.generator(function()
			local _iterable = Base.new()
			local _own = _iterable["@@iterator"]
			local _iterator = _iterable
			if _own then
				_iterator = _own(_iterable)
			end
			local _next = _iterator.next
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
	end)())
end)
show("one whose `next` is a method", function()
	local Count
	do
		Count = setmetatable({}, {
			__tostring = function()
				return "Count"
			end,
		})
		Count.__index = Count
		function Count.new(...)
			local self = setmetatable({}, Count)
			return self:constructor(...) or self
		end
		function Count:constructor(last)
			self.last = last
			self.at = 0
		end
		function Count:next()
			self.at += 1
			return if self.at > self.last then {
				done = true,
				value = "counted",
			} else {
				done = false,
				value = self.at,
			}
		end
		Count["@@iterator"] = function(self)
			return self
		end
	end
	return all((function()
		return TS.generator(function()
			local _iterable = Count.new(3)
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
			return _returnValue
		end)
	end)())
end)
show("a pattern of one", function()
	local Count
	do
		Count = setmetatable({}, {
			__tostring = function()
				return "Count"
			end,
		})
		Count.__index = Count
		function Count.new(...)
			local self = setmetatable({}, Count)
			return self:constructor(...) or self
		end
		function Count:constructor()
			self.at = 0
		end
		function Count:next()
			self.at += 1
			return if self.at > 3 then {
				done = true,
				value = nil,
			} else {
				done = false,
				value = self.at,
			}
		end
		Count["@@iterator"] = function(self)
			return self
		end
	end
	local Twice
	do
		Twice = setmetatable({}, {
			__tostring = function()
				return "Twice"
			end,
		})
		Twice.__index = Twice
		function Twice.new(...)
			local self = setmetatable({}, Twice)
			return self:constructor(...) or self
		end
		function Twice:constructor()
		end
		function Twice:next()
			return {
				done = false,
				value = 0,
			}
		end
		Twice["@@iterator"] = function(self)
			local count = Count.new()
			count:next()
			return count
		end
	end
	local _binding = Count.new()
	local _iterator = _binding["@@iterator"](_binding)
	local _next = _iterator.next
	local _result = _next(_iterator)
	local _done = _result.done
	local first = if _done then nil else _result.value
	if not _done then
		local _result_1 = _next(_iterator)
		_done = _result_1.done
	end
	local _value
	if not _done then
		local _result_1 = _next(_iterator)
		_done = _result_1.done
		_value = if _done then nil else _result_1.value
	end
	local third = _value
	local _value_1
	if not _done then
		local _result_1 = _next(_iterator)
		_done = _result_1.done
		_value_1 = if _done then nil else _result_1.value
	end
	local fourth = _value_1
	if fourth == nil then
		fourth = "none"
	end
	local _binding_1 = Twice.new()
	local _iterator_1 = _binding_1["@@iterator"](_binding_1)
	local _next_1 = _iterator_1.next
	local _result_1 = _next_1(_iterator_1)
	local _done_1 = _result_1.done
	local second = if _done_1 then nil else _result_1.value
	local _rest = {}
	if not _done_1 then
		local _length = 0
		while true do
			local _result_2 = _next_1(_iterator_1)
			if _result_2.done then
				break
			end
			_length += 1
			_rest[_length] = _result_2.value
		end
	end
	local rest = _rest
	return `{first} {third} {fourth} {second} {table.concat(rest, " ")}`
end)
show("one whose `next` is sent values", function()
	local Echo
	do
		Echo = setmetatable({}, {
			__tostring = function()
				return "Echo"
			end,
		})
		Echo.__index = Echo
		function Echo.new(...)
			local self = setmetatable({}, Echo)
			return self:constructor(...) or self
		end
		function Echo:constructor()
			self.said = {}
		end
		function Echo:next(sent)
			if sent ~= nil then
				table.insert(self.said, sent)
			end
			return if #self.said == 2 then {
				done = true,
				value = table.concat(self.said, "+"),
			} else {
				done = false,
				value = #self.said,
			}
		end
		Echo["@@iterator"] = function(self)
			return self
		end
	end
	local outer = (function()
		return TS.generator(function()
			local _iterable = Echo.new()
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
			return _returnValue
		end)
	end)()
	outer.next("not seen")
	outer.next("a")
	return outer.next("b").value
end)
show("one that never ends", function()
	local forever = {
		["@@iterator"] = function(self)
			return TS.generator(function()
				do
					local n = 1
					local _shouldIncrement = false
					while true do
						if _shouldIncrement then
							n += 1
						else
							_shouldIncrement = true
						end
						coroutine.yield(n)
					end
				end
			end)
		end,
	}
	return all((function()
		return TS.generator(function()
			local _own = forever["@@iterator"]
			local _iterator = forever
			if _own then
				_iterator = _own(forever)
			end
			local _next = _iterator.next
			local _currentInput
			while true do
				local _result = _next(_currentInput)
				if _result.done then
					break
				end
				_currentInput = coroutine.yield(_result.value)
			end
		end)
	end)())
end)
show("an `Iterable`", function()
	local function each(from)
		return TS.generator(function()
			local _own = from["@@iterator"]
			local _iterator = from
			if _own then
				_iterator = _own(from)
			end
			local _next = _iterator.next
			local _isMethod = rawget(_iterator, "next") == nil or next(_iterator, next(_iterator)) ~= nil
			local _currentInput
			while true do
				local _result = if _isMethod then _next(_iterator, _currentInput) else _next(_currentInput)
				if _result.done then
					break
				end
				_currentInput = coroutine.yield(_result.value)
			end
		end)
	end
	local Pair
	do
		Pair = setmetatable({}, {
			__tostring = function()
				return "Pair"
			end,
		})
		Pair.__index = Pair
		function Pair.new(...)
			local self = setmetatable({}, Pair)
			return self:constructor(...) or self
		end
		function Pair:constructor()
		end
		Pair["@@iterator"] = function(self)
			return TS.generator(function()
				coroutine.yield("l")
				coroutine.yield("r")
			end)
		end
	end
	local function made()
		return TS.generator(function()
			coroutine.yield("m")
		end)
	end
	return all(each(Pair.new())) .. ", " .. all(each(made()))
end)
show("a type with nothing but an iterator", function()
	local Two
	do
		Two = setmetatable({}, {
			__tostring = function()
				return "Two"
			end,
		})
		Two.__index = Two
		function Two.new(...)
			local self = setmetatable({}, Two)
			return self:constructor(...) or self
		end
		function Two:constructor(name)
			self.name = name
			self.at = 0
		end
		function Two:next()
			self.at += 1
			return if self.at > 2 then {
				done = true,
				value = self.at,
			} else {
				done = false,
				value = self.name .. tostring(self.at),
			}
		end
		Two["@@iterator"] = function(self)
			return self
		end
	end
	local function made()
		return TS.generator(function()
			coroutine.yield("m")
			return 7
		end)
	end
	local ends = {}
	local function each(from)
		return TS.generator(function()
			local _own = from["@@iterator"]
			local _iterator = from
			if _own then
				_iterator = _own(from)
			end
			local _next = _iterator.next
			local _currentInput
			local _returnValue
			while true do
				local _result = if _own then _next(_iterator, _currentInput) else _next(_currentInput)
				if _result.done then
					_returnValue = _result.value
					break
				end
				_currentInput = coroutine.yield(_result.value)
			end
			table.insert(ends, _returnValue)
		end)
	end
	return table.concat({ all(each(Two.new("t"))), all(each(made())), all(each({
		["@@iterator"] = function(self)
			return Two.new("o")
		end,
	})), table.concat(ends, " ") }, ", ")
end)
show("one of two", function()
	local Left
	do
		Left = setmetatable({}, {
			__tostring = function()
				return "Left"
			end,
		})
		Left.__index = Left
		function Left.new(...)
			local self = setmetatable({}, Left)
			return self:constructor(...) or self
		end
		function Left:constructor()
			self.left = 1
		end
		Left["@@iterator"] = function(self)
			return TS.generator(function()
				coroutine.yield("left")
			end)
		end
	end
	local Right
	do
		Right = setmetatable({}, {
			__tostring = function()
				return "Right"
			end,
		})
		Right.__index = Right
		function Right.new(...)
			local self = setmetatable({}, Right)
			return self:constructor(...) or self
		end
		function Right:constructor()
			self.right = 1
		end
		Right["@@iterator"] = function(self)
			return TS.generator(function()
				coroutine.yield("right")
			end)
		end
	end
	local function made()
		return TS.generator(function()
			coroutine.yield("made")
		end)
	end
	local function each(from)
		return TS.generator(function()
			local _next = from["@@iterator"](from).next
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
	local function any(from)
		return TS.generator(function()
			local _own = from["@@iterator"]
			local _iterator = from
			if _own then
				_iterator = _own(from)
			end
			local _next = _iterator.next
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
	return table.concat({ all(each(Left.new())), all(each(Right.new())), all(any(Left.new())), all(any(made())) }, ", ")
end)
show("a type parameter", function()
	local Named
	do
		Named = setmetatable({}, {
			__tostring = function()
				return "Named"
			end,
		})
		Named.__index = Named
		function Named.new(...)
			local self = setmetatable({}, Named)
			return self:constructor(...) or self
		end
		function Named:constructor(name)
			self.name = name
		end
		Named["@@iterator"] = function(self)
			return TS.generator(function()
				coroutine.yield(self.name)
			end)
		end
	end
	local function each(from, list)
		return TS.generator(function()
			local _next = from["@@iterator"](from).next
			local _currentInput
			while true do
				local _result = _next(_currentInput)
				if _result.done then
					break
				end
				_currentInput = coroutine.yield(_result.value)
			end
			for _, _v in list do
				coroutine.yield(_v)
			end
		end)
	end
	return all(each(Named.new("n"), { 4, 5 }))
end)
show("asked by hand", function()
	local Once
	do
		Once = setmetatable({}, {
			__tostring = function()
				return "Once"
			end,
		})
		Once.__index = Once
		function Once.new(...)
			local self = setmetatable({}, Once)
			return self:constructor(...) or self
		end
		function Once:constructor()
		end
		Once["@@iterator"] = function(self)
			return TS.generator(function()
				coroutine.yield("by hand")
			end)
		end
	end
	local _iterable = Once.new()
	local _own = _iterable["@@iterator"]
	local _iterator = _iterable
	if _own then
		_iterator = _own(_iterable)
	end
	local from = _iterator
	local key = "@@iterator"
	local _exp = from.next().value
	local _exp_1 = from.next().done
	local _self = Once.new()
	return `{_exp} {_exp_1} {_self[key](_self).next().value}`
end)
show("the other symbol", function()
	local held = {
		["@@asyncIterator"] = 1,
		["@@iterator"] = 2,
	}
	return held["@@asyncIterator"] * 10 + held["@@iterator"]
end)
-- Behind the type `Iterable` nothing says what a table is: a list, a set or a map.
show("a list behind the type `Iterable`", function()
	local function each(from)
		return TS.generator(function()
			local _own = from["@@iterator"]
			local _iterator = from
			if _own then
				_iterator = _own(from)
			end
			local _next = _iterator.next
			local _isMethod = rawget(_iterator, "next") == nil or next(_iterator, next(_iterator)) ~= nil
			local _currentInput
			while true do
				local _result = if _isMethod then _next(_iterator, _currentInput) else _next(_currentInput)
				if _result.done then
					break
				end
				_currentInput = coroutine.yield(_result.value)
			end
		end)
	end
	return all(each({ 1, 2 }))
end)
return nil
