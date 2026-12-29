-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What a function calls in a `try` may give several values where no type says so: all of them reach the caller.
local function plain(f)
	return f()
end
local function tried(f)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(f())
	end, function(e)
		error(e)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function caught(f)
	local _exitType, _returns = TS.try(function()
		error({ "no" })
	end, function()
		return TS.TRY_RETURN, table.pack(f())
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function cleaned(f)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(f())
	end, nil, function()
		print("cleaned")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function caughtAndCleaned(f)
	local _exitType, _returns = TS.try(function()
		error({ "no" })
	end, function()
		return TS.TRY_RETURN, table.pack(f())
	end, function()
		print("cleaned too")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function bound(f)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(f())
	end, nil, function() end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function maybe(f, skip)
	local _exitType, _returns = TS.try(function()
		if skip then
			return TS.TRY_RETURN, table.pack(nil)
		end
		return TS.TRY_RETURN, table.pack(f())
	end, nil, function()
		print("maybe")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function result(f)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(f(4))
	end, nil, function()
		print("result")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function branded(f)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(f())
	end, nil, function()
		print("branded")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function unknown(f)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(f())
	end, nil, function()
		print("unknown")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function any(f)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(f(5))
	end, function(e)
		error(e)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
-- The outer one hands on what the inner one has packed, and a value that is only one.
local function nested(f, own)
	for _, _ in { 1 } do
		local _exitType, _returns = TS.try(function()
			local _exitType_1, _returns_1 = TS.try(function()
				if own ~= nil then
					return TS.TRY_RETURN, table.pack(own)
				end
			end, nil, function()
				print("inner")
			end)
			if _exitType_1 then
				return _exitType_1, _returns_1
			end
			local _exitType_2, _returns_2 = TS.try(function()
				return TS.TRY_RETURN, table.pack(f())
			end, nil, function()
				print("second")
			end)
			if _exitType_2 then
				return _exitType_2, _returns_2
			end
		end, function(e)
			error(e)
		end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
		end
	end
	return f()
end
local a, b = plain(function()
	return pair(0)
end)
print("plain", a, b)
local c, d = tried(function()
	return pair(1)
end)
print("tried", c, d)
local e, f = caught(function()
	return pair(2)
end)
print("caught", e, f)
local g, h = cleaned(function()
	return pair(3)
end)
print("cleaned", g, h)
local i, j = caughtAndCleaned(function()
	return pair(4)
end)
print("caught and cleaned", i, j)
local k, l = bound(function()
	return pair(5)
end)
print("bound", k, l)
local m, n = maybe(function()
	return pair(6)
end, false)
print("maybe", m, n)
print("skipped", maybe(function()
	return 1
end, true), maybe(function()
	return 1
end, false))
local o, p = result(pair)
print("result", o, p)
local q, r = branded(function()
	return pair(7)
end)
print("branded", q, r)
local s, t = unknown(function()
	return pair(8)
end)
print("unknown", s, t)
local u, v = any(pair)
print("any", u, v)
local w, x = nested(function()
	return pair(9)
end, nil)
print("nested", w, x)
print("one", nested(function()
	return 1
end, 2), tried(function()
	return 3
end))
return nil
