-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Declarations and their inferred types.
local function count(n)
	return TS.generator(function()
		do
			local i = 0
			local _shouldIncrement = false
			while true do
				if _shouldIncrement then
					i += 1
				else
					_shouldIncrement = true
				end
				if not (i < n) then
					break
				end
				coroutine.yield(i)
			end
		end
	end)
end
local function empty()
	return TS.generator(function() end)
end
local function bare()
	return TS.generator(function()
		coroutine.yield()
		coroutine.yield(nil)
	end)
end
local function defaults(a, _param)
	return TS.generator(function()
		if a == nil then
			a = 1
		end
		local b = _param.b
		local c = _param.c
		if c == nil then
			c = 2
		end
		coroutine.yield(a + b + c)
		return "end"
	end)
end
local function early(n)
	return TS.generator(function()
		if n > 2 then
			return n
		end
		coroutine.yield("small")
		return "done"
	end)
end
-- Expressions and methods.
local expr = function()
	return TS.generator(function()
		coroutine.yield(1)
		coroutine.yield("two")
	end)
end
local named
named = function(n)
	return TS.generator(function()
		coroutine.yield(n)
		if n > 0 then
			local _next = named(n - 1).next
			local _currentInput
			while true do
				local _result = _next(_currentInput)
				if _result.done then
					break
				end
				_currentInput = coroutine.yield(_result.value)
			end
		end
	end)
end
local holder = {
	items = function(self)
		return TS.generator(function()
			coroutine.yield(1)
		end)
	end,
	plain = function()
		return TS.generator(function()
			coroutine.yield(2)
		end)
	end,
	["computed key"] = function(self)
		return TS.generator(function()
			coroutine.yield(3)
		end)
	end,
}
local Tree
do
	Tree = setmetatable({}, {
		__tostring = function()
			return "Tree"
		end,
	})
	Tree.__index = Tree
	function Tree.new(...)
		local self = setmetatable({}, Tree)
		return self:constructor(...) or self
	end
	function Tree:constructor(value, left, right)
		self.value = value
		self.left = left
		self.right = right
	end
	function Tree:walk()
		return TS.generator(function()
			if self.left then
				local _next = self.left:walk().next
				local _currentInput
				while true do
					local _result = _next(_currentInput)
					if _result.done then
						break
					end
					_currentInput = coroutine.yield(_result.value)
				end
			end
			coroutine.yield(self.value)
			if self.right then
				local _next = self.right:walk().next
				local _currentInput
				while true do
					local _result = _next(_currentInput)
					if _result.done then
						break
					end
					_currentInput = coroutine.yield(_result.value)
				end
			end
		end)
	end
	function Tree:pair()
		return TS.generator(function()
			coroutine.yield(Tree.new(1))
			coroutine.yield(Tree.new(2))
		end)
	end
end
-- What `yield` gives back.
local function talk()
	return TS.generator(function()
		local first = coroutine.yield("a")
		local sum = first + (coroutine.yield("b"))
		sum += coroutine.yield("c")
		print(coroutine.yield("d"), (coroutine.yield("e")))
		if (coroutine.yield("f")) > 1 then
			return sum
		end
		local list = { coroutine.yield("g"), (coroutine.yield("h")) }
		local held = {
			x = coroutine.yield("i"),
			y = 1,
		}
		return #list + held.x + (if cond() then coroutine.yield("j") else 0)
	end)
end
-- Answers it until it ends.
local function answered(answers)
	local asked = talk()
	local step = asked.next(0)
	for _, n in answers do
		if not step.done then
			step = asked.next(n)
		end
	end
	return step.value
end
-- Reading one.
local function read()
	local out = {}
	for _result in count(3).next do
		if _result.done then
			break
		end
		local i = _result.value
		table.insert(out, i)
	end
	for _result in expr().next do
		if _result.done then
			break
		end
		local v = _result.value
		table.insert(out, v)
	end
	for _result in named(2).next do
		if _result.done then
			break
		end
		local v = _result.value
		table.insert(out, v)
	end
	for _result in holder:items().next do
		if _result.done then
			break
		end
		local v = _result.value
		table.insert(out, v)
	end
	for _result in holder.plain().next do
		if _result.done then
			break
		end
		local v = _result.value
		table.insert(out, v)
	end
	for _result in holder["computed key"](holder).next do
		if _result.done then
			break
		end
		local v = _result.value
		table.insert(out, v)
	end
	for _result in Tree.new(2, Tree.new(1), Tree.new(3)):walk().next do
		if _result.done then
			break
		end
		local v = _result.value
		table.insert(out, v)
	end
	for _result in Tree:pair().next do
		if _result.done then
			break
		end
		local _binding = _result.value
		local value = _binding.value
		table.insert(out, value)
	end
	for _result in empty().next do
		if _result.done then
			break
		end
		local _ = _result.value
		table.insert(out, "never")
	end
	for _result in bare().next do
		if _result.done then
			break
		end
		local v = _result.value
		local kind = if v == nil then "nothing" else "something"
		table.insert(out, kind)
	end
	local _array = {}
	local _length = #_array
	for _result in count(2).next do
		if _result.done then
			break
		end
		_length += 1
		_array[_length] = _result.value
	end
	for _result in early(1).next do
		if _result.done then
			break
		end
		_length += 1
		_array[_length] = _result.value
	end
	local all = _array
	for _, v in all do
		table.insert(out, v)
	end
	local it = defaults(1, {
		b = 2,
	})
	local step = it.next()
	while not step.done do
		local got = step.value
		table.insert(out, got)
		step = it.next()
	end
	local last = step.value
	table.insert(out, last)
	local said = talk()
	said.next()
	local reply = said.next(5)
	local word = reply.value
	table.insert(out, word)
	return out
end
return {
	count = count,
	talk = talk,
	answered = answered,
	read = read,
}
