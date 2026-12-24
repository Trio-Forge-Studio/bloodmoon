-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Kinds of values in places that treat them in a way of their own.
-- A class made where only the return type of what is around it asks for its type.
local function made(take)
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
			self.value = 1
		end
		function _class:read()
			return self.value
		end
	end
	return take(_class)
end
local alsoMade = function(take)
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
		function _class:read()
			return 1
		end
	end
	return take(_class)
end
-- The type of a cast is that of the default, not what the call in it gives.
local cast = function(value)
	if value == nil then
		value = { pair() }
	end
	return value
end
local kept = function(value)
	if value == nil then
		value = { pair() }
	end
	return unpack(value)
end
local parted = function(value)
	if value == nil then
		value = { pair() }
	end
	return unpack(value)
end
local function castInside(value)
	if value == nil then
		value = { pair() }
	end
	local held = value
	return held
end
-- What `&&` keeps of an enum whose members are not known is nothing.
local function tested(flag)
	local _condition = mode()
	if _condition ~= 0 and _condition == _condition and _condition then
		_condition = flag
	end
	if _condition then
		print(1)
	end
	local _condition_1 = mode()
	if _condition_1 ~= 0 and _condition_1 == _condition_1 and _condition_1 then
		_condition_1 = 1
	end
	local last = _condition_1
	if last then
		print(last)
	end
	local _condition_2 = mode()
	if not (_condition_2 ~= 0 and _condition_2 == _condition_2 and _condition_2) then
		_condition_2 = 2
	end
	local first = _condition_2
	if first ~= 0 and first == first and first then
		print(first)
	end
end
-- roblox-ts leaves the function a `try` returns to that function.
local function leaves(flag, list)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			return flag
		end)
	end, function()
		return TS.TRY_RETURN, table.pack(function()
			return list
		end)
	end, function()
		print(1)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function leavesTwice(flag)
	local _exitType, _returns = TS.try(function()
		if flag then
			return TS.TRY_RETURN, table.pack(function()
				return flag
			end)
		end
		return TS.TRY_RETURN, table.pack(function()
			return flag
		end)
	end, function()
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
		end
		return TS.TRY_RETURN, table.pack(_class)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function leavesLoop(flag, list)
	for _, item in list do
		local _exitType, _returns = TS.try(function()
			if flag then
				return TS.TRY_RETURN, table.pack(function()
					return item
				end)
			end
			return TS.TRY_BREAK
		end, function()
			return TS.TRY_RETURN, table.pack(item)
		end)
		if _exitType == TS.TRY_RETURN then
			return unpack(_returns, 1, _returns.n)
		elseif _exitType then
			break
		end
	end
	return run(function()
		return 1
	end)
end
-- Two of the same count as two: of what one may be, the wider kind is left.
local function twice(value, flag)
	return { if flag then value else value, ({ value, value })[1] }
end
local either = function(value, flag)
	return if flag then value else value
end
local taken = function(value)
	return ({ value, value })[2]
end
-- A tuple spread into an object is still a list.
local function spreadPair(index)
	local _object = table.clone({ pair() })
	setmetatable(_object, nil)
	local held = _object
	local _object_1 = table.clone({ pair() })
	setmetatable(_object_1, nil)
	_object_1.name = "a"
	local named = _object_1
	return { held[1], held[index + 1], #held, named[2] }
end
return {
	made = made,
	castInside = castInside,
	tested = tested,
	leaves = leaves,
	leavesTwice = leavesTwice,
	leavesLoop = leavesLoop,
	twice = twice,
	spreadPair = spreadPair,
	alsoMade = alsoMade,
	cast = cast,
	kept = kept,
	parted = parted,
	either = either,
	taken = taken,
}
