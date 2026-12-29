-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Plain blocks
local _success = pcall(function()
	print("a")
end)
if not _success then
	print("b")
end
local _success_1, _error = pcall(function()
	print("a")
end)
local _thrown
if not _success_1 then
	_success_1, _error = xpcall(function(e)
		print(e)
		e = 1
		print(e)
	end, TS.keep, _error)
	_thrown = not _success_1 and TS.kept(_error)
end
print("done")
if not _success_1 then
	error(TS.rethrown(_error, _thrown), 0)
end
local function fails()
	local _success_2, _error_1 = xpcall(function()
		error("x")
	end, TS.keep)
	local _thrown_1 = not _success_2 and TS.kept(_error_1)
	print("cleanup")
	if not _success_2 then
		error(TS.rethrown(_error_1, _thrown_1), 0)
	end
end
local _success_2 = pcall(function()
	fails()
end)
if not _success_2 then
	print("failed")
end
local _success_3 = pcall(function()
	-- only a comment
end)
if not _success_3 then
	-- nothing to do
end
pcall(function() end)
-- Values that cross the blocks
local count = 0
local _success_4, _error_1 = pcall(function()
	count += 1
	local inner = count + 1
	print(inner)
	error("oops", 0)
end)
if not _success_4 then
	local e = _error_1
	if type(e) == "string" then
		print(#e, e)
	else
		error(e, 0)
	end
end
-- Return
local function parse(s)
	local _success_5, _left, _value = pcall(function()
		local n = tonumber(s)
		if n == nil then
			error("not a number", 0)
		end
		return true, n
	end)
	if not _success_5 then
		return nil
	elseif _left then
		return _value
	end
end
local function nothing(b)
	local _success_5, _left = pcall(function()
		if b then
			return true
		end
		print("on")
	end)
	if not _success_5 then
		return nil
	elseif _left then
		return nil
	end
	print("after")
end
local function last(b)
	local _success_5, _left, _value = pcall(function()
		if b then
			error("bad")
		end
		return true, "try"
	end)
	local _thrown_1
	if not _success_5 then
		_success_5, _left, _value = xpcall(function()
			return true, "catch"
		end, TS.keep)
		_thrown_1 = not _success_5 and TS.kept(_left)
	end
	print("finally")
	if not _success_5 then
		error(TS.rethrown(_left, _thrown_1), 0)
	elseif _left then
		return _value
	end
end
local function overrides()
	local _success_5, _left, _value = pcall(function()
		return true, 1
	end)
	return 2
end
-- A statement needed first
local function order(xs)
	local i = 0
	local _success_5, _left, _value = pcall(function()
		if #xs == 0 then
			error("empty", 0)
		end
		local _original = i
		i += 1
		local _exp = xs[_original + 1]
		local _original_1 = i
		i += 1
		return true, _exp + xs[_original_1 + 1]
	end)
	if not _success_5 then
		local e = _left
		local _original = i
		i += 1
		print(e, _original, i)
		local _original_1 = i
		i += 1
		return _original_1
	elseif _left then
		return _value
	end
end
return {
	parse = parse,
	nothing = nothing,
	last = last,
	overrides = overrides,
	order = order,
}
