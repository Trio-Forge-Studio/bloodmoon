-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- 3194, 3202: functions given back from inside `try`.
local function arrow()
	local x = 7
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			return x
		end)
	end, function()
		return TS.TRY_RETURN, table.pack(function()
			return -1
		end)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function named()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			return num()
		end)
	end, nil, function()
		print("done")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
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
local function object()
	local _exitType, _returns = TS.try(function()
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
local function deep()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			local _exitType_1, _returns_1 = TS.try(function()
				return TS.TRY_RETURN, table.pack(function()
					return 1
				end)
			end, function()
				return TS.TRY_RETURN, table.pack(nil)
			end)
			if _exitType_1 then
				return unpack(_returns_1, 1, _returns_1.n)
			end
		end)
	end, function()
		return TS.TRY_RETURN, table.pack(nil)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local later = TS.async(function()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			return 1
		end)
	end, function()
		return TS.TRY_RETURN, table.pack(TS.async(function()
			return 2
		end))
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
local function each()
	return TS.generator(function()
		local _exitType, _returns = TS.try(function()
			coroutine.yield(1)
			return TS.TRY_RETURN, table.pack(function()
				return 1
			end)
		end, function()
			return TS.TRY_RETURN, table.pack(function(x)
				return x
			end)
		end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
		end
	end)
end
local function either(a)
	local _exitType, _returns = TS.try(function()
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
return {
	arrow = arrow,
	named = named,
	several = several,
	cast = cast,
	object = object,
	deep = deep,
	each = each,
	either = either,
	later = later,
}
