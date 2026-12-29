-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Plain blocks
TS.try(function()
	print("a")
end, function()
	print("b")
end)
TS.try(function()
	print("a")
end, function(e)
	print(e)
	e = 1
	print(e)
end, function()
	print("done")
end)
local function fails()
	TS.try(function()
		error("x")
	end, nil, function()
		print("cleanup")
	end)
end
TS.try(function()
	fails()
end, function(e)
	print("failed")
end)
TS.try(function()
	-- only a comment
end, function()
	-- nothing to do
end)
TS.try(function() end, function(err) end)
-- Values that cross the blocks
local count = 0
TS.try(function()
	count += 1
	local inner = count + 1
	print(inner)
	error("oops")
end, function(e)
	if type(e) == "string" then
		print(#e, e)
	else
		error(e)
	end
end)
-- Return
local function parse(s)
	local _exitType, _returns = TS.try(function()
		local n = tonumber(s)
		if n == nil then
			error("not a number")
		end
		return TS.TRY_RETURN, table.pack(n)
	end, function(e)
		return TS.TRY_RETURN, table.pack(nil)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function nothing(b)
	local _exitType, _returns = TS.try(function()
		if b then
			return TS.TRY_RETURN, table.pack(nil)
		end
		print("on")
	end, function()
		return TS.TRY_RETURN, table.pack(nil)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	print("after")
end
local function last(b)
	local _exitType, _returns = TS.try(function()
		if b then
			error("bad")
		end
		return TS.TRY_RETURN, table.pack("try")
	end, function()
		return TS.TRY_RETURN, table.pack("catch")
	end, function()
		print("finally")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function overrides()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(1)
	end, nil, function()
		return TS.TRY_RETURN, table.pack(2)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
-- A statement needed first
local function order(xs)
	local i = 0
	local _exitType, _returns = TS.try(function()
		if #xs == 0 then
			error("empty", 0)
		end
		local _original = i
		i += 1
		local _exp = xs[_original + 1]
		local _original_1 = i
		i += 1
		return TS.TRY_RETURN, table.pack(_exp + xs[_original_1 + 1])
	end, function(e)
		local _original = i
		i += 1
		print(e, _original, i)
		local _original_1 = i
		i += 1
		return TS.TRY_RETURN, table.pack(_original_1)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
return {
	parse = parse,
	nothing = nothing,
	last = last,
	overrides = overrides,
	order = order,
}
