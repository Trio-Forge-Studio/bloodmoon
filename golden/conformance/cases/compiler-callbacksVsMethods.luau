-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local Example
do
	Example = setmetatable({}, {
		__tostring = function()
			return "Example"
		end,
	})
	Example.__index = Example
	function Example.new(...)
		local self = setmetatable({}, Example)
		return self:constructor(...) or self
	end
	function Example:constructor()
		self.value = 10
	end
	function Example.callback(value)
		return value
	end
	function Example:method(value)
		return self.value + value
	end
	function Example.staticCallback(value)
		return value
	end
	function Example:staticMethod(value)
		return self.staticCallback(value)
	end
end
local object = Example.new()
object.callback(123)
object:method(123)
Example.staticCallback(123)
Example:staticMethod(123)
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function original(value)
	return value + 1
end
local assigned = original
assigned(41)
local callback = function(value)
	return value + 1
end
callback(41)
local optional = (function()
	return callback
end)()
local _result = optional
if _result ~= nil then
	_result(41)
end
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
object:foo(123)
return nil
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function callback(value)
	return value
end
local function method(self, value)
	return self.value + value
end
local callbackExpression = function(value)
	return value
end
local methodExpression = function(self, value)
	return self.value + value
end
local object = {
	value = 10,
	callback = callback,
	method = method,
	callbackExpression = callbackExpression,
	methodExpression = methodExpression,
}
object.callback(123)
object:method(123)
object.callbackExpression(123)
object:methodExpression(123)
return nil
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
object.callback(123)
object:method(123)
return nil
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
object:method(123)
object.callback(123)
return nil
-- CASE 7
-- Compiled with roblox-ts v3.0.0-dev-d850993
numbers.callback(123)
numbers:method(123)
strings.callback("value")
strings:method("value")
return nil
-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
local object = {
	value = 10,
	callback = function(value)
		return value
	end,
	method = function(self, value)
		return self.value + value
	end,
	callbackExpression = function(value)
		return value
	end,
	methodExpression = function(self, value)
		return self.value + value
	end,
}
object.callback(123)
object:method(123)
object.callbackExpression(123)
object:methodExpression(123)
return nil
-- CASE 9
-- Compiled with roblox-ts v3.0.0-dev-d850993
object[callbackKey](123)
object[methodKey](object, 123)
local _result = optional
if _result ~= nil then
	_result.callback(123)
end
local _result_1 = optional
if _result_1 ~= nil then
	_result_1:method(123)
end
return nil
-- CASE 10
-- Compiled with roblox-ts v3.0.0-dev-d850993
local Derived
do
	local super = Base
	Derived = setmetatable({}, {
		__tostring = function()
			return "Derived"
		end,
		__index = super,
	})
	Derived.__index = Derived
	function Derived.new(...)
		local self = setmetatable({}, Derived)
		return self:constructor(...) or self
	end
	function Derived:constructor(...)
		super.constructor(self, ...)
	end
	function Derived:run()
		super.callback(41)
		super.callback(41)
		super.method(self, 41)
		super.method(self, 41)
	end
end
return nil
-- REFUSED 11
3:25: TS7006: Parameter 'value' implicitly has an 'any' type.
-- CASE 12
-- Compiled with roblox-ts v3.0.0-dev-d850993
mock:mockImplementation(function()
	error("rate-limited")
end)
local object = {
	method = (function()
		return 42
	end),
}
object:method(100)
local callback = (function()
	return 43
end)
callback(nil, 100)
return nil
-- CASE 13
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function declared()
	return 40
end
local arrow = function()
	return 41
end
local expression = function()
	return 42
end
accept(declared)
accept(arrow)
accept(expression)
accept(function()
	return 43
end)
accept(function()
	return 44
end)
local object = {
	declared = declared,
	arrow = arrow,
	expression = expression,
}
object:declared()
object:arrow()
object:expression()
return nil
-- REFUSED 14
4:12: `arguments` is not supported!
4:12: Attempted to assign non-method where method was expected.
