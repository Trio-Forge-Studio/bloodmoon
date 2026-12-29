-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a function calls in a `try` may give several values where no type says so: all of them reach the caller.
local function plain(f)
	return f()
end
local function tried(f)
	local _success, _left, _value = pcall(function()
		return true, table.pack(f())
	end)
	if not _success then
		local e = _left
		error(e)
	elseif _left then
		return unpack(_value, 1, _value.n)
	end
end
local function caught(f)
	local _success = pcall(function()
		error({ "no" })
	end)
	if not _success then
		return f()
	end
end
local function cleaned(f)
	local _success, _left, _value = pcall(function()
		return true, table.pack(f())
	end)
	print("cleaned")
	if not _success then
		error(_left, 0)
	elseif _left then
		return unpack(_value, 1, _value.n)
	end
end
local function caughtAndCleaned(f)
	local _success, _left, _value = pcall(function()
		error({ "no" })
	end)
	if not _success then
		_success, _left, _value = pcall(function()
			return true, table.pack(f())
		end)
	end
	print("cleaned too")
	if not _success then
		error(_left, 0)
	elseif _left then
		return unpack(_value, 1, _value.n)
	end
end
local function bound(f)
	local _success, _left, _value = pcall(function()
		return true, table.pack(f())
	end)
	if not _success then
		error(_left, 0)
	elseif _left then
		return unpack(_value, 1, _value.n)
	end
end
local function maybe(f, skip)
	local _success, _left, _value = pcall(function()
		if skip then
			return true, table.pack(nil)
		end
		return true, table.pack(f())
	end)
	print("maybe")
	if not _success then
		error(_left, 0)
	elseif _left then
		return unpack(_value, 1, _value.n)
	end
end
local function result(f)
	local _success, _left, _value = pcall(function()
		return true, table.pack(f(4))
	end)
	print("result")
	if not _success then
		error(_left, 0)
	elseif _left then
		return unpack(_value, 1, _value.n)
	end
end
local function branded(f)
	local _success, _left, _value = pcall(function()
		return true, table.pack(f())
	end)
	print("branded")
	if not _success then
		error(_left, 0)
	elseif _left then
		return unpack(_value, 1, _value.n)
	end
end
local function unknown(f)
	local _success, _left, _value = pcall(function()
		return true, table.pack(f())
	end)
	print("unknown")
	if not _success then
		error(_left, 0)
	elseif _left then
		return unpack(_value, 1, _value.n)
	end
end
local function any(f)
	local _success, _left, _value = pcall(function()
		return true, table.pack(f(5))
	end)
	if not _success then
		local e = _left
		error(e)
	elseif _left then
		return unpack(_value, 1, _value.n)
	end
end
-- The outer one hands on what the inner one has packed, and a value that is only one.
local function nested(f, own)
	for _, _ in { 1 } do
		local _success, _left, _value = pcall(function()
			local _success_1, _left_1, _value_1 = pcall(function()
				if own ~= nil then
					return true, own
				end
			end)
			print("inner")
			if not _success_1 then
				error(_left_1, 0)
			elseif _left_1 then
				return true, table.pack(_value_1)
			end
			local _success_2, _left_2, _value_2 = pcall(function()
				return true, table.pack(f())
			end)
			print("second")
			if not _success_2 then
				error(_left_2, 0)
			elseif _left_2 then
				return true, _value_2
			end
		end)
		if not _success then
			local e = _left
			error(e)
		elseif _left then
			return unpack(_value, 1, _value.n)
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
