-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- More `try`s in one list than Luau has room for variables: each ends with its own.
local said = {}
local function many(way)
	do
		local _success, _left, _value = pcall(function()
			if way == 1 then
				return true, 1
			end
			if way == -1 then
				error({ 1 })
			end
		end)
		if not _success then
			local e = _left
			table.insert(said, `{e[1]}`)
		elseif _left then
			return _value
		end
	end
	do
		local _success, _left, _value = xpcall(function()
			if way == 2 then
				return true, 2
			end
			if way == -2 then
				error({ 2 })
			end
		end, TS.keep)
		local _thrown = not _success and TS.kept(_left)
		table.insert(said, "2")
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left then
			return _value
		end
	end
	pcall(function()
		if way == 3 then
			error({ 3 })
		end
	end)
	do
		local _success, _left, _value = pcall(function()
			if way == 4 then
				return true, 4
			end
			if way == -4 then
				error({ 4 })
			end
		end)
		if not _success then
			local e = _left
			table.insert(said, `{e[1]}`)
		elseif _left then
			return _value
		end
	end
	do
		local _success, _left, _value = xpcall(function()
			if way == 5 then
				return true, 5
			end
			if way == -5 then
				error({ 5 })
			end
		end, TS.keep)
		local _thrown = not _success and TS.kept(_left)
		table.insert(said, "5")
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left then
			return _value
		end
	end
	pcall(function()
		if way == 6 then
			error({ 6 })
		end
	end)
	do
		local _success, _left, _value = pcall(function()
			if way == 7 then
				return true, 7
			end
			if way == -7 then
				error({ 7 })
			end
		end)
		if not _success then
			local e = _left
			table.insert(said, `{e[1]}`)
		elseif _left then
			return _value
		end
	end
	do
		local _success, _left, _value = xpcall(function()
			if way == 8 then
				return true, 8
			end
			if way == -8 then
				error({ 8 })
			end
		end, TS.keep)
		local _thrown = not _success and TS.kept(_left)
		table.insert(said, "8")
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left then
			return _value
		end
	end
	pcall(function()
		if way == 9 then
			error({ 9 })
		end
	end)
	do
		local _success, _left, _value = pcall(function()
			if way == 10 then
				return true, 10
			end
			if way == -10 then
				error({ 10 })
			end
		end)
		if not _success then
			local e = _left
			table.insert(said, `{e[1]}`)
		elseif _left then
			return _value
		end
	end
	do
		local _success, _left, _value = xpcall(function()
			if way == 11 then
				return true, 11
			end
			if way == -11 then
				error({ 11 })
			end
		end, TS.keep)
		local _thrown = not _success and TS.kept(_left)
		table.insert(said, "11")
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left then
			return _value
		end
	end
	pcall(function()
		if way == 12 then
			error({ 12 })
		end
	end)
	do
		local _success, _left, _value = pcall(function()
			if way == 13 then
				return true, 13
			end
			if way == -13 then
				error({ 13 })
			end
		end)
		if not _success then
			local e = _left
			table.insert(said, `{e[1]}`)
		elseif _left then
			return _value
		end
	end
	do
		local _success, _left, _value = xpcall(function()
			if way == 14 then
				return true, 14
			end
			if way == -14 then
				error({ 14 })
			end
		end, TS.keep)
		local _thrown = not _success and TS.kept(_left)
		table.insert(said, "14")
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left then
			return _value
		end
	end
	pcall(function()
		if way == 15 then
			error({ 15 })
		end
	end)
	do
		local _success, _left, _value = pcall(function()
			if way == 16 then
				return true, 16
			end
			if way == -16 then
				error({ 16 })
			end
		end)
		if not _success then
			local e = _left
			table.insert(said, `{e[1]}`)
		elseif _left then
			return _value
		end
	end
	do
		local _success, _left, _value = xpcall(function()
			if way == 17 then
				return true, 17
			end
			if way == -17 then
				error({ 17 })
			end
		end, TS.keep)
		local _thrown = not _success and TS.kept(_left)
		table.insert(said, "17")
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left then
			return _value
		end
	end
	pcall(function()
		if way == 18 then
			error({ 18 })
		end
	end)
	do
		local _success, _left, _value = pcall(function()
			if way == 19 then
				return true, 19
			end
			if way == -19 then
				error({ 19 })
			end
		end)
		if not _success then
			local e = _left
			table.insert(said, `{e[1]}`)
		elseif _left then
			return _value
		end
	end
	do
		local _success, _left, _value = xpcall(function()
			if way == 20 then
				return true, 20
			end
			if way == -20 then
				error({ 20 })
			end
		end, TS.keep)
		local _thrown = not _success and TS.kept(_left)
		table.insert(said, "20")
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left then
			return _value
		end
	end
	pcall(function()
		if way == 21 then
			error({ 21 })
		end
	end)
	do
		local _success, _left, _value = pcall(function()
			if way == 22 then
				return true, 22
			end
			if way == -22 then
				error({ 22 })
			end
		end)
		if not _success then
			local e = _left
			table.insert(said, `{e[1]}`)
		elseif _left then
			return _value
		end
	end
	return 0
end
local function all()
	local got = {}
	for way = -22, 22 do
		table.clear(said)
		local _success, _error = pcall(function()
			table.insert(got, `{many(way)}`)
		end)
		if not _success then
			local e = _error
			table.insert(got, `thrown {e[1]}`)
		end
		table.insert(got, table.concat(said, " "))
	end
	return table.concat(got, ", ")
end
return {
	all = all,
}
