-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local seen = {}
for _, x in { 1, 2, 3, 4, 5 } do
	local _exitType, _returns = TS.try(function()
		if x == 2 then
			return TS.TRY_CONTINUE
		end
		if x == 4 then
			return TS.TRY_BREAK
		end
		table.insert(seen, x)
	end, function()
		return TS.TRY_BREAK
	end, function()
		table.insert(seen, -x)
	end)
	if _exitType == TS.TRY_BREAK then
		break
	elseif _exitType then
		continue
	end
end
print(table.concat(seen, " "))
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 5) then
			break
		end
		local _exitType, _returns = TS.try(function()
			if i == 1 then
				return TS.TRY_CONTINUE
			end
			if i == 3 then
				error("three")
			end
			print(i)
		end, function(e)
			return TS.TRY_CONTINUE
		end)
		if _exitType then
			continue
		end
		print("end", i)
	end
end
-- The counter is written, so every `continue` steps it
do
	local _i = 0
	local _shouldIncrement = false
	while true do
		local i = _i
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 6) then
			break
		end
		local _exitType, _returns = TS.try(function()
			if i == 1 then
				i += 2
				return TS.TRY_CONTINUE
			end
		end, function() end)
		if _exitType then
			_i = i
			continue
		end
		print("copied", i)
		_i = i
	end
end
local n = 0
while n < 4 do
	n += 1
	local _exitType, _returns = TS.try(function()
		local _exitType_1, _returns_1 = TS.try(function()
			if n == 1 then
				return TS.TRY_CONTINUE
			end
			if n == 3 then
				return TS.TRY_BREAK
			end
		end, nil, function()
			print("inner", n)
		end)
		if _exitType_1 then
			return _exitType_1
		end
	end, nil, function()
		print("outer", n)
	end)
	if _exitType == TS.TRY_BREAK then
		break
	elseif _exitType then
		continue
	end
	print("body", n)
end
repeat
	do
		local _exitType, _returns = TS.try(function()
			n -= 1
			if n == 1 then
				return TS.TRY_BREAK
			end
		end, function() end)
		if _exitType then
			break
		end
	end
until not (n > 0)
-- A loop or switch inside the block takes its own `break`
local function find(rows, wanted)
	for _, row in rows do
		local _exitType, _returns = TS.try(function()
			for _1, x in row do
				if x == 0 then
					break
				end
				if x < 0 then
					continue
				end
				if x == wanted then
					return TS.TRY_RETURN, table.pack(row)
				end
			end
			local _exp = #row
			local _continue = false
			repeat
				if _exp == 0 then
					_continue = true
					break
				end
				if _exp == 1 then
					break
				end
				return TS.TRY_RETURN, table.pack(nil)
			until true
			if _continue then
				continue
			end
		end, function()
			return TS.TRY_RETURN, table.pack(nil)
		end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
		end
	end
	return rows[1]
end
local function nested(xs)
	local _exitType, _returns = TS.try(function()
		for _, x in xs do
			local _exitType_1, _returns_1 = TS.try(function()
				if x == 1 then
					return TS.TRY_RETURN, table.pack("one")
				end
				if x == 2 then
					return TS.TRY_BREAK
				end
				if x == 3 then
					return TS.TRY_CONTINUE
				end
				if x == 4 then
					error("four")
				end
			end, function()
				return TS.TRY_RETURN, table.pack("caught")
			end)
			if _exitType_1 == TS.TRY_RETURN then
				return _exitType_1, _returns_1
			elseif _exitType_1 == TS.TRY_BREAK then
				break
			elseif _exitType_1 then
				continue
			end
			print("x", x)
		end
		local _exitType_1, _returns_1 = TS.try(function()
			if #xs == 1 then
				return TS.TRY_RETURN, table.pack("alone")
			end
		end, function() end)
		if _exitType_1 then
			return _exitType_1, _returns_1
		end
	end, nil, function()
		print("left")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	return "end"
end
-- `switch` around the block
local function pick(n)
	repeat
		local _fallthrough = false
		if n == 1 then
			local _exitType, _returns = TS.try(function()
				if n > 0 then
					return TS.TRY_BREAK
				end
			end, function() end)
			if _exitType then
				break
			end
			print("no")
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			local _exitType, _returns = TS.try(function()
				return TS.TRY_RETURN, table.pack("two")
			end, function() end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
		end
		print("default")
	until true
	return "out"
end
-- Functions inside the block keep their own `return`
local function closures()
	TS.try(function()
		local f = function(x)
			if x > 1 then
				return x
			end
			return 0
		end
		local g = function()
			local _exitType, _returns = TS.try(function()
				return TS.TRY_RETURN, table.pack(f(2))
			end, function()
				return TS.TRY_RETURN, table.pack(1)
			end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
		end
		print(f(1) + g())
	end, function(e)
		local h = function()
			return e
		end
		print((h()))
	end)
end
return {
	find = find,
	nested = nested,
	pick = pick,
	closures = closures,
}
