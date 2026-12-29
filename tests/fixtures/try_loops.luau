-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local seen = {}
for _, x in { 1, 2, 3, 4, 5 } do
	local _success, _left = pcall(function()
		if x == 2 then
			return "continue"
		end
		if x == 4 then
			return "break"
		end
		table.insert(seen, x)
	end)
	local _thrown
	if not _success then
		_success, _left = xpcall(function()
			return "break"
		end, TS.keep)
		_thrown = not _success and TS.kept(_left)
	end
	table.insert(seen, -x)
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left == "break" then
		break
	elseif _left then
		continue
	end
end
print(table.concat(seen, " "))
for i = 0, 4 do
	local _success, _left = pcall(function()
		if i == 1 then
			return true
		end
		if i == 3 then
			error("three")
		end
		print(i)
	end)
	if not _success then
		continue
	elseif _left then
		continue
	end
	print("end", i)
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
		local _success, _left = pcall(function()
			if i == 1 then
				i += 2
				return true
			end
		end)
		if _success and _left then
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
	local _success, _left = xpcall(function()
		local _success_1, _left_1 = xpcall(function()
			if n == 1 then
				return "continue"
			end
			if n == 3 then
				return "break"
			end
		end, TS.keep)
		local _thrown = not _success_1 and TS.kept(_left_1)
		print("inner", n)
		if not _success_1 then
			error(TS.rethrown(_left_1, _thrown), 0)
		elseif _left_1 == "break" then
			return "break"
		elseif _left_1 then
			return "continue"
		end
	end, TS.keep)
	local _thrown = not _success and TS.kept(_left)
	print("outer", n)
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left == "break" then
		break
	elseif _left then
		continue
	end
	print("body", n)
end
repeat
	do
		local _success, _left = pcall(function()
			n -= 1
			if n == 1 then
				return true
			end
		end)
		if _success and _left then
			break
		end
	end
until not (n > 0)
-- A loop or switch inside the block takes its own `break`
local function find(rows, wanted)
	for _, row in rows do
		local _success, _left, _value = pcall(function()
			for _1, x in row do
				if x == 0 then
					break
				end
				if x < 0 then
					continue
				end
				if x == wanted then
					return "return", row
				end
			end
			local _exp = #row
			repeat
				if _exp == 0 then
					continue
				end
				if _exp == 1 then
					break
				end
				return "return"
			until true
		end)
		if not _success then
			return nil
		elseif _left then
			return _value
		end
	end
	return rows[1]
end
local function nested(xs)
	local _success, _left, _value = xpcall(function()
		for _, x in xs do
			local _success_1, _left_1, _value_1 = pcall(function()
				if x == 1 then
					return "return", "one"
				end
				if x == 2 then
					return "break"
				end
				if x == 3 then
					return "continue"
				end
				if x == 4 then
					error("four")
				end
			end)
			if not _success_1 then
				return true, "caught"
			elseif _left_1 == "return" then
				return true, _value_1
			elseif _left_1 == "break" then
				break
			elseif _left_1 then
				continue
			end
			print("x", x)
		end
		local _success_1, _left_1, _value_1 = pcall(function()
			if #xs == 1 then
				return true, "alone"
			end
		end)
		if _success_1 and _left_1 then
			return true, _value_1
		end
	end, TS.keep)
	local _thrown = not _success and TS.kept(_left)
	print("left")
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left then
		return _value
	end
	return "end"
end
-- `switch` around the block
local function pick(n)
	repeat
		local _fallthrough = false
		if n == 1 then
			local _success, _left = pcall(function()
				if n > 0 then
					return true
				end
			end)
			if _success and _left then
				break
			end
			print("no")
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			local _success, _left, _value = pcall(function()
				return true, "two"
			end)
			if _success and _left then
				return _value
			end
		end
		print("default")
	until true
	return "out"
end
-- Functions inside the block keep their own `return`
local function closures(broken)
	local _success, _error = pcall(function()
		local f = function(x)
			if x > 1 then
				return x
			end
			return 0
		end
		local g = function()
			local _success_1, _left, _value = pcall(function()
				return true, f(2)
			end)
			if not _success_1 then
				return 1
			elseif _left then
				return _value
			end
		end
		if broken then
			error("broken", 0)
		end
		print(f(1) + g())
	end)
	if not _success then
		local e = _error
		local h = function()
			return e
		end
		print((h()))
	end
end
return {
	find = find,
	nested = nested,
	pick = pick,
	closures = closures,
}
