-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What is wanted of an expression, passed on to what is in it.
-- The static fields of a class expression are asked to be what the class is.
local _class
do
	_class = setmetatable({}, {
		__tostring = function()
			return "Anonymous"
		end,
	})
	_class.__index = _class
	function _class.new(...)
		local self = setmetatable({}, _class)
		return self:constructor(...) or self
	end
	function _class:constructor()
	end
	_class.onHit = function(damage)
		return damage + 1
	end
	_class.range = { 1, "s" }
	_class.kind = {
		name = "a",
	}
end
local handlers = _class
-- A cast to `never` asks for `never` in every part, so these `yield`s need no type.
local function asNever(x)
	return TS.generator(function()
		local _object = {}
		local _left = "a"
		local _original = x
		x += 1
		_object[_left] = _original
		_object.b = coroutine.yield()
		local made = _object
		local list = { coroutine.yield(x), 1 }
		return { made, list }
	end)
end
-- Neither `undefined` nor `null` is left of an `unknown` before `||`.
local function spreadUnknown(u, x)
	local _object = {}
	local _condition = u
	if not (_condition ~= 0 and _condition == _condition and _condition ~= "" and _condition) then
		_condition = x
	end
	if type(_condition) == "table" then
		for _k, _v in _condition do
			_object[_k] = _v
		end
	end
	return _object
end
-- The function is not tested here, but the `0` would be if it decided the `if` alone.
local function tested(x)
	local none = 0
	local _condition = x
	if _condition ~= 0 and _condition == _condition and _condition then
		local _condition_1 = none
		if not (_condition_1 ~= 0 and _condition_1 == _condition_1 and _condition_1) then
			_condition_1 = (function()
				return 1
			end)
		end
		_condition = _condition_1
	end
	if _condition ~= 0 and _condition == _condition and _condition then
		return 1
	end
	return 2
end
return {
	asNever = asNever,
	spreadUnknown = spreadUnknown,
	tested = tested,
	handlers = handlers,
}
