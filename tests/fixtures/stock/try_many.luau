-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- More `try`s in one list than Luau has room for variables: each ends with its own.
local said = {}
local function many(way)
	local _exitType, _returns = TS.try(function()
		if way == 1 then
			return TS.TRY_RETURN, table.pack(1)
		end
		if way == -1 then
			error({ 1 })
		end
	end, function(e)
		table.insert(said, `{e[1]}`)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	local _exitType_1, _returns_1 = TS.try(function()
		if way == 2 then
			return TS.TRY_RETURN, table.pack(2)
		end
		if way == -2 then
			error({ 2 })
		end
	end, nil, function()
		table.insert(said, "2")
	end)
	if _exitType_1 then
		return unpack(_returns_1, 1, _returns_1.n)
	end
	TS.try(function()
		if way == 3 then
			error({ 3 })
		end
	end, function() end)
	local _exitType_2, _returns_2 = TS.try(function()
		if way == 4 then
			return TS.TRY_RETURN, table.pack(4)
		end
		if way == -4 then
			error({ 4 })
		end
	end, function(e)
		table.insert(said, `{e[1]}`)
	end)
	if _exitType_2 then
		return unpack(_returns_2, 1, _returns_2.n)
	end
	local _exitType_3, _returns_3 = TS.try(function()
		if way == 5 then
			return TS.TRY_RETURN, table.pack(5)
		end
		if way == -5 then
			error({ 5 })
		end
	end, nil, function()
		table.insert(said, "5")
	end)
	if _exitType_3 then
		return unpack(_returns_3, 1, _returns_3.n)
	end
	TS.try(function()
		if way == 6 then
			error({ 6 })
		end
	end, function() end)
	local _exitType_4, _returns_4 = TS.try(function()
		if way == 7 then
			return TS.TRY_RETURN, table.pack(7)
		end
		if way == -7 then
			error({ 7 })
		end
	end, function(e)
		table.insert(said, `{e[1]}`)
	end)
	if _exitType_4 then
		return unpack(_returns_4, 1, _returns_4.n)
	end
	local _exitType_5, _returns_5 = TS.try(function()
		if way == 8 then
			return TS.TRY_RETURN, table.pack(8)
		end
		if way == -8 then
			error({ 8 })
		end
	end, nil, function()
		table.insert(said, "8")
	end)
	if _exitType_5 then
		return unpack(_returns_5, 1, _returns_5.n)
	end
	TS.try(function()
		if way == 9 then
			error({ 9 })
		end
	end, function() end)
	local _exitType_6, _returns_6 = TS.try(function()
		if way == 10 then
			return TS.TRY_RETURN, table.pack(10)
		end
		if way == -10 then
			error({ 10 })
		end
	end, function(e)
		table.insert(said, `{e[1]}`)
	end)
	if _exitType_6 then
		return unpack(_returns_6, 1, _returns_6.n)
	end
	local _exitType_7, _returns_7 = TS.try(function()
		if way == 11 then
			return TS.TRY_RETURN, table.pack(11)
		end
		if way == -11 then
			error({ 11 })
		end
	end, nil, function()
		table.insert(said, "11")
	end)
	if _exitType_7 then
		return unpack(_returns_7, 1, _returns_7.n)
	end
	TS.try(function()
		if way == 12 then
			error({ 12 })
		end
	end, function() end)
	local _exitType_8, _returns_8 = TS.try(function()
		if way == 13 then
			return TS.TRY_RETURN, table.pack(13)
		end
		if way == -13 then
			error({ 13 })
		end
	end, function(e)
		table.insert(said, `{e[1]}`)
	end)
	if _exitType_8 then
		return unpack(_returns_8, 1, _returns_8.n)
	end
	local _exitType_9, _returns_9 = TS.try(function()
		if way == 14 then
			return TS.TRY_RETURN, table.pack(14)
		end
		if way == -14 then
			error({ 14 })
		end
	end, nil, function()
		table.insert(said, "14")
	end)
	if _exitType_9 then
		return unpack(_returns_9, 1, _returns_9.n)
	end
	TS.try(function()
		if way == 15 then
			error({ 15 })
		end
	end, function() end)
	local _exitType_10, _returns_10 = TS.try(function()
		if way == 16 then
			return TS.TRY_RETURN, table.pack(16)
		end
		if way == -16 then
			error({ 16 })
		end
	end, function(e)
		table.insert(said, `{e[1]}`)
	end)
	if _exitType_10 then
		return unpack(_returns_10, 1, _returns_10.n)
	end
	local _exitType_11, _returns_11 = TS.try(function()
		if way == 17 then
			return TS.TRY_RETURN, table.pack(17)
		end
		if way == -17 then
			error({ 17 })
		end
	end, nil, function()
		table.insert(said, "17")
	end)
	if _exitType_11 then
		return unpack(_returns_11, 1, _returns_11.n)
	end
	TS.try(function()
		if way == 18 then
			error({ 18 })
		end
	end, function() end)
	local _exitType_12, _returns_12 = TS.try(function()
		if way == 19 then
			return TS.TRY_RETURN, table.pack(19)
		end
		if way == -19 then
			error({ 19 })
		end
	end, function(e)
		table.insert(said, `{e[1]}`)
	end)
	if _exitType_12 then
		return unpack(_returns_12, 1, _returns_12.n)
	end
	local _exitType_13, _returns_13 = TS.try(function()
		if way == 20 then
			return TS.TRY_RETURN, table.pack(20)
		end
		if way == -20 then
			error({ 20 })
		end
	end, nil, function()
		table.insert(said, "20")
	end)
	if _exitType_13 then
		return unpack(_returns_13, 1, _returns_13.n)
	end
	TS.try(function()
		if way == 21 then
			error({ 21 })
		end
	end, function() end)
	local _exitType_14, _returns_14 = TS.try(function()
		if way == 22 then
			return TS.TRY_RETURN, table.pack(22)
		end
		if way == -22 then
			error({ 22 })
		end
	end, function(e)
		table.insert(said, `{e[1]}`)
	end)
	if _exitType_14 then
		return unpack(_returns_14, 1, _returns_14.n)
	end
	return 0
end
local function all()
	local got = {}
	for way = -22, 22 do
		table.clear(said)
		TS.try(function()
			table.insert(got, `{many(way)}`)
		end, function(e)
			table.insert(got, `thrown {e[1]}`)
		end)
		table.insert(got, table.concat(said, " "))
	end
	return table.concat(got, ", ")
end
return {
	all = all,
}
