-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local left = 5
local It
do
	It = setmetatable({}, {
		__tostring = function()
			return "It"
		end,
	})
	It.__index = It
	function It.new(...)
		local self = setmetatable({}, It)
		return self:constructor(...) or self
	end
	function It:constructor()
	end
	function It:next()
		left -= 1
		return {
			value = `{left}`,
			done = left < 0,
		}
	end
	It["@@iterator"] = function(self)
		return self
	end
end
local Foo
do
	Foo = setmetatable({}, {
		__tostring = function()
			return "Foo"
		end,
	})
	Foo.__index = Foo
	function Foo.new(...)
		local self = setmetatable({}, Foo)
		return self:constructor(...) or self
	end
	function Foo:constructor()
	end
end
local FooIt
do
	FooIt = setmetatable({}, {
		__tostring = function()
			return "FooIt"
		end,
	})
	FooIt.__index = FooIt
	function FooIt.new(...)
		local self = setmetatable({}, FooIt)
		return self:constructor(...) or self
	end
	function FooIt:constructor()
	end
	function FooIt:next()
		return {
			value = Foo.new(),
			done = false,
		}
	end
	FooIt["@@iterator"] = function(self)
		return self
	end
end
do
	local _binding = It.new()
	local _own = _binding["@@iterator"]
	local _iterator = _binding
	if _own then
		_iterator = _own(_binding)
	end
	local _next = _iterator.next
	local _result = if _own then _next(_iterator) else _next()
	local _done = _result.done
	local a = if _done then nil else _result.value
	local _value
	if not _done then
		local _result_1 = if _own then _next(_iterator) else _next()
		_done = _result_1.done
		_value = if _done then nil else _result_1.value
	end
	local b = _value
	print(a, b)
end
do
	local function g()
		return TS.generator(function()
			local _iterable = It.new()
			local _own = _iterable["@@iterator"]
			local _iterator = _iterable
			if _own then
				_iterator = _own(_iterable)
			end
			local _next = _iterator.next
			local _currentInput
			while true do
				local _result = if _own then _next(_iterator, _currentInput) else _next(_currentInput)
				if _result.done then
					break
				end
				_currentInput = coroutine.yield(_result.value)
			end
		end)
	end
	for _result in g().next do
		if _result.done then
			break
		end
		local x = _result.value
		print(x)
	end
end
do
	local m = {
		a = It.new(),
	}
	print(m)
end
return nil
