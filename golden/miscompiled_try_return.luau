-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `return` of a function straight out of a `try`: the function that has the `try` answers nothing.
local function arrow(n)
	TS.try(function()
		return function()
			return n
		end
	end, function()
		return function()
			return -1
		end
	end)
end
print(arrow(1) ~= nil)
local function written(n)
	TS.try(function()
		return function()
			return n
		end
	end, nil, function()
		print("finally")
	end)
end
print(written(1) ~= nil)
local function caught(n)
	TS.try(function()
		error("thrown", 0)
	end, function()
		return function()
			return n
		end
	end)
end
print(caught(1) ~= nil)
-- The same with something around the function is right.
local use = function(f)
	return f()
end
local function called(n)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(use(function()
			return n
		end))
	end, function()
		return TS.TRY_RETURN, table.pack(-1)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function held(n)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack({
			f = function()
				return n
			end,
		})
	end, function()
		return TS.TRY_RETURN, table.pack({
			f = function()
				return -1
			end,
		})
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function named(n)
	local _exitType, _returns = TS.try(function()
		local f = function()
			return n
		end
		return TS.TRY_RETURN, table.pack(f)
	end, function()
		return function()
			return -1
		end
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
print(called(1), held(2).f(), named(3)())
return nil
