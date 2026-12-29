-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- 3194, 3202: functions given back from inside `try`, with something around them. `try_functions` has the plain ones.
local function several(a)
	for _, x in { 1, 2 } do
		local _exitType, _returns = TS.try(function()
			if a then
				return TS.TRY_RETURN, table.pack({ function()
					return x
				end })
			end
			if x > 1 then
				return TS.TRY_BREAK
			end
		end, function(e)
			return TS.TRY_RETURN, table.pack({})
		end)
		if _exitType == TS.TRY_RETURN then
			return unpack(_returns, 1, _returns.n)
		elseif _exitType then
			break
		end
	end
	return {}
end
local function cast()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			return 1
		end)
	end, function()
		return TS.TRY_RETURN, table.pack(function()
			return 2
		end)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function object(broken)
	local _exitType, _returns = TS.try(function()
		if broken then
			error("broken", 0)
		end
		return TS.TRY_RETURN, table.pack({
			f = function()
				return 1
			end,
		})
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
				self.x = 1
			end
		end
		return TS.TRY_RETURN, table.pack(_class)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function either(a, broken)
	local _exitType, _returns = TS.try(function()
		if broken then
			error("broken", 0)
		end
		return TS.TRY_RETURN, table.pack(if a then function()
			return 1
		end else function()
			return 2
		end)
	end, function()
		return TS.TRY_RETURN, table.pack(a and (function()
			return 3
		end))
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function called()
	for _, f in several(true) do
		print(f())
	end
	print(cast()())
	local two = either(false)
	if two then
		print(two())
	end
	local made = object()
	print(if made.f ~= nil then made.f() else 0)
	local other = object(true)
	print(if other.f ~= nil then 0 else other.new().x)
end
return {
	several = several,
	cast = cast,
	object = object,
	either = either,
	called = called,
}
