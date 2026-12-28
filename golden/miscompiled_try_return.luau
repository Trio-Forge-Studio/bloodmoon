-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `return` of a function straight out of a `try`, for which roblox-ts has the function around it answer nothing.
local function arrow(n)
	local _exitType, _returns = TS.try(function()
		if n < 0 then
			error("thrown", 0)
		end
		return TS.TRY_RETURN, table.pack(function()
			return n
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
print(arrow(1)(), arrow(-2)())
local function written(n)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			return n
		end)
	end, nil, function()
		print("finally")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
print(written(2)())
local function caught(n)
	local _exitType, _returns = TS.try(function()
		error("thrown", 0)
	end, function()
		return TS.TRY_RETURN, table.pack(function()
			return n
		end)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
print(caught(3)())
-- The same with something around the function, which roblox-ts has right.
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
		if n < 0 then
			error("thrown", 0)
		end
		local f = function()
			return n
		end
		return TS.TRY_RETURN, table.pack(f)
	end, function()
		return TS.TRY_RETURN, table.pack(function()
			return -1
		end)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
print(called(1), held(2).f(), named(3)(), named(-2)())
return nil
