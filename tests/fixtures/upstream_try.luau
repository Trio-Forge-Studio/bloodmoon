-- Compiled with roblox-ts v3.0.0-dev-d850993
-- 3194, 3202: functions given back from inside `try`, with something around them. `try_functions` has the plain ones.
local function several(a)
	for _, x in { 1, 2 } do
		local _success, _left, _value = pcall(function()
			if a then
				return "return", { function()
					return x
				end }
			end
			if x > 1 then
				return "break"
			end
		end)
		if not _success then
			return {}
		elseif _left == "return" then
			return _value
		elseif _left then
			break
		end
	end
	return {}
end
local function cast()
	local _success, _left, _value = pcall(function()
		return true, function()
			return 1
		end
	end)
	if not _success then
		return function()
			return 2
		end
	elseif _left then
		return _value
	end
end
local function object(broken)
	local _success, _left, _value = pcall(function()
		if broken then
			error("broken", 0)
		end
		return true, {
			f = function()
				return 1
			end,
		}
	end)
	if not _success then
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
		return _class
	elseif _left then
		return _value
	end
end
local function either(a, broken)
	local _success, _left, _value = pcall(function()
		if broken then
			error("broken", 0)
		end
		return true, if a then function()
			return 1
		end else function()
			return 2
		end
	end)
	if not _success then
		return a and (function()
			return 3
		end)
	elseif _left then
		return _value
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
