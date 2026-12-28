-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Given in both blocks
local function both()
	local x
	TS.try(function()
		x = num()
	end, function()
		x = 0
	end)
	return x + 1
end
-- Given where it goes on
local function leaves()
	local x
	local _exitType, _returns = TS.try(function()
		x = num()
	end, function()
		return TS.TRY_RETURN, table.pack(0)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	return x + 1
end
-- Given in `finally`
local function always()
	local x
	TS.try(function()
		num()
	end, nil, function()
		x = 1
	end)
	return x
end
-- A write in the block shows in the handler, a test does not
local function widened(s)
	local v = nil
	local _exitType, _returns = TS.try(function()
		v = "a"
		v = num()
		if s == nil then
			return TS.TRY_RETURN, table.pack(0)
		end
		print(#s)
	end, function()
		local seen = v
		local _condition = s
		if _condition == nil then
			_condition = "none"
		end
		print(seen, _condition)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	return if type(v) == "number" then v else 1
end
-- `finally` runs with everything, then flow goes on with what ended well
local function through()
	local v = load()
	TS.try(function()
		if v == nil then
			error("none", 0)
		end
	end, nil, function()
		local either = v
		print(either)
	end)
	return #v
end
local function relayed()
	local v
	local _exitType, _returns = TS.try(function()
		local _exitType_1, _returns_1 = TS.try(function()
			v = load()
			if v == nil then
				return TS.TRY_RETURN, table.pack("none")
			end
		end, nil, function()
			local _condition = v
			if _condition == nil then
				_condition = "early"
			end
			print(_condition)
		end)
		if _exitType_1 then
			return _exitType_1, _returns_1
		end
		print(#v)
	end, function()
		local _condition = v
		if _condition == nil then
			_condition = "failed"
		end
		print(_condition)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	local _condition = v
	if _condition == nil then
		_condition = "end"
	end
	return _condition
end
-- The end cannot be reached
local function ends(b)
	local _exitType, _returns = TS.try(function()
		if b then
			return TS.TRY_RETURN, table.pack(1)
		end
		error("no", 0)
	end, function(e)
		error(e, 0)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function endless()
	while true do
		local _exitType, _returns = TS.try(function()
			return TS.TRY_RETURN, table.pack(num())
		end, function()
			return TS.TRY_CONTINUE
		end)
		if _exitType == TS.TRY_RETURN then
			return unpack(_returns, 1, _returns.n)
		elseif _exitType then
			continue
		end
	end
end
-- Types that come out of a block
local kind = function(n)
	local _exitType, _returns = TS.try(function()
		if n > 1 then
			return TS.TRY_RETURN, table.pack("many")
		end
		return TS.TRY_RETURN, table.pack(n)
	end, function()
		return TS.TRY_RETURN, table.pack(nil)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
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
