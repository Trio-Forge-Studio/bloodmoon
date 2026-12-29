-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Given in both blocks
local function both()
	local x
	local _success = pcall(function()
		x = num()
	end)
	if not _success then
		x = 0
	end
	return x + 1
end
-- Given where it goes on
local function leaves()
	local x
	local _success = pcall(function()
		x = num()
	end)
	if not _success then
		return 0
	end
	return x + 1
end
-- Given in `finally`
local function always()
	local x
	local _success, _error = xpcall(function()
		num()
	end, TS.keep)
	local _thrown = not _success and TS.kept(_error)
	x = 1
	if not _success then
		error(TS.rethrown(_error, _thrown), 0)
	end
	return x
end
-- A write in the block shows in the handler, a test does not
local function widened(s)
	local v = nil
	local _success, _left, _value = pcall(function()
		v = "a"
		v = num()
		if s == nil then
			return true, 0
		end
		print(#s)
	end)
	if not _success then
		local seen = v
		local _condition = s
		if _condition == nil then
			_condition = "none"
		end
		print(seen, _condition)
	elseif _left then
		return _value
	end
	return if type(v) == "number" then v else 1
end
-- `finally` runs with everything, then flow goes on with what ended well
local function through()
	local v = load()
	local _success, _error = xpcall(function()
		if v == nil then
			error("none", 0)
		end
	end, TS.keep)
	local _thrown = not _success and TS.kept(_error)
	do
		local either = v
		print(either)
	end
	if not _success then
		error(TS.rethrown(_error, _thrown), 0)
	end
	return #v
end
local function relayed()
	local v
	local _success, _left, _value = pcall(function()
		local _success_1, _left_1, _value_1 = xpcall(function()
			v = load()
			if v == nil then
				return true, "none"
			end
		end, TS.keep)
		local _thrown = not _success_1 and TS.kept(_left_1)
		do
			local _condition = v
			if _condition == nil then
				_condition = "early"
			end
			print(_condition)
		end
		if not _success_1 then
			error(TS.rethrown(_left_1, _thrown), 0)
		elseif _left_1 then
			return true, _value_1
		end
		print(#v)
	end)
	if not _success then
		local _condition = v
		if _condition == nil then
			_condition = "failed"
		end
		print(_condition)
	elseif _left then
		return _value
	end
	local _condition = v
	if _condition == nil then
		_condition = "end"
	end
	return _condition
end
-- The end cannot be reached
local function ends(b)
	local _success, _left, _value = pcall(function()
		if b then
			return true, 1
		end
		error("no")
	end)
	if not _success then
		local e = _left
		error(e, 0)
	elseif _left then
		return _value
	end
end
local function endless()
	while true do
		local _success, _left, _value = pcall(function()
			return true, num()
		end)
		if not _success then
			continue
		elseif _left then
			return _value
		end
	end
end
-- Types that come out of a block
local kind = function(n)
	local _success, _left, _value = pcall(function()
		if n > 1 then
			return true, "many"
		end
		return true, n
	end)
	if not _success then
		return nil
	elseif _left then
		return _value
	end
end
local k = kind(1)
print(k)
return {
	both = both,
	leaves = leaves,
	always = always,
	widened = widened,
	through = through,
	relayed = relayed,
	ends = ends,
	endless = endless,
	kind = kind,
}
