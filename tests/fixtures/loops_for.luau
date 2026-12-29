-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local TOP = 10
local STEP = 2
local HALF = TOP / STEP
local THIRD = TOP / 3
local FIRST, _, LAST = 1, 2, 9
if LAST == nil then
	LAST = 1
end
local moving = 5
-- Bounds and steps roblox-ts can count on.
for i = 0, 9 do
	print(i)
end
for i = 0, TOP, STEP do
	print(i)
end
for i = TOP, 1, -STEP do
	print(i)
end
for i = TOP, HALF, -1 do
	print(i)
end
for i = 0, TOP - 1 do
	print(i)
end
for i = 0, 10, 2 do
	print(i)
end
for i = 9, 1, -(STEP + 1) do
	print(i)
end
for i = FIRST, LAST - 1, 2 do
	print(i)
end
for i = -3, 2 ^ 3 - 1 do
	print(i)
end
for i = 0x10, 99, 10 do
	print(i)
end
for i = 0, TOP - 2 do
	print(i)
end
for i = TOP, -TOP + 1, - -(-STEP) do
	print(i)
end
for i = 0, TOP do
	if i > 3 then
		break
	end
end
-- And those it cannot.
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < THIRD) then
			break
		end
		print(i)
	end
end
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < #list) then
			break
		end
		print(i)
	end
end
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < moving) then
			break
		end
		print(i)
	end
end
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < width) then
			break
		end
		print(i)
	end
end
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 1.5) then
			break
		end
		print(i)
	end
end
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 0.5
		else
			_shouldIncrement = true
		end
		if not (i < 5) then
			break
		end
		print(i)
	end
end
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 0
		else
			_shouldIncrement = true
		end
		if not (i < 5) then
			break
		end
		break
	end
end
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i -= 1
		else
			_shouldIncrement = true
		end
		if not (i < 5) then
			break
		end
		break
	end
end
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i = 1 - i
		else
			_shouldIncrement = true
		end
		if not (i < 5) then
			break
		end
		break
	end
end
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i *= 2
		else
			_shouldIncrement = true
		end
		if not (i < 5) then
			break
		end
		break
	end
end
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i ~= 5) then
			break
		end
		print(i)
	end
end
do
	local _i = 0
	while true do
		local i = _i
		if not (i < 5) then
			break
		end
		i += 1
		_i = i
	end
end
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
		if not (i < 5) then
			break
		end
		i += 1
		_i = i
	end
end
do
	local i = 0
	local j = 1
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
		print(j)
	end
end
local LATER
local function late()
	for i = 0, LATER - 1 do
		print(i)
	end
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += LATER
			else
				_shouldIncrement = true
			end
			if not (i < 9) then
				break
			end
			print(i)
		end
	end
	local own = 3
	for i = 0, own - 1, own do
		print(i)
	end
	do
		local inner = 1
		for i = 0, inner - 1, inner do
			print(i)
		end
	end
end
LATER = 3
late()
local k = 0
do
	k = 1
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			k += 1
		else
			_shouldIncrement = true
		end
		if not (k < 3) then
			break
		end
		print(k)
	end
end
while k < 5 do
	k += 1
end
while true do
	break
end
do
	k += 1
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			k += num()
		else
			_shouldIncrement = true
		end
		if not (k < 9) then
			break
		end
	end
end
-- Variables that go into the next turn.
for i = 0, 2 do
	run(function()
		return print(i)
	end)
end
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
		if not (i < 9) then
			break
		end
		if i == 1 then
			_i = i
			continue
		end
		i += 1
		if i == 5 then
			run(function()
				return print(i)
			end)
			_i = i
			continue
		end
		for _1, x in list do
			if x > i then
				continue
			end
		end
		while num() > 3 do
			continue
		end
		_i = i
	end
end
do
	local _iCopy = 0
	local n = function()
		return _iCopy
	end
	local _i = _iCopy
	local _shouldIncrement = false
	while true do
		local i = _i
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		print(n())
		_i = i
	end
end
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
		if not (i < 9) then
			break
		end
		local _success, _left = pcall(function()
			if i == 2 then
				return "continue"
			end
			if num() > 2 then
				return "break"
			end
			i += 1
		end)
		if not _success then
			_i = i
			continue
		elseif _left == "break" then
			break
		elseif _left then
			_i = i
			continue
		end
		_i = i
	end
end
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
		if not (i < 9) then
			break
		end
		i += 1
		local _success, _left = xpcall(function()
			do
				local _j = 0
				local _shouldIncrement_1 = false
				while true do
					local j = _j
					if _shouldIncrement_1 then
						j += 1
					else
						_shouldIncrement_1 = true
					end
					if not (j < 9) then
						break
					end
					j += 1
					local _success_1, _left_1 = xpcall(function()
						if j > i then
							return true
						end
					end, TS.keep)
					local _thrown = not _success_1 and TS.kept(_left_1)
					print(j)
					if not _success_1 then
						error(TS.rethrown(_left_1, _thrown), 0)
					elseif _left_1 then
						_j = j
						continue
					end
					_j = j
				end
			end
			return true
		end, TS.keep)
		local _thrown = not _success and TS.kept(_left)
		print(i)
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left then
			_i = i
			continue
		end
		_i = i
	end
end
do
	local _a, _b = 0, 9
	local _shouldIncrement = false
	while true do
		local a = _a
		local b = _b
		if _shouldIncrement then
			local _original = a
			a += 1
			local _original_1 = b
			b -= 1
		else
			_shouldIncrement = true
		end
		if not (a < b) then
			break
		end
		run(function()
			return print(a, b)
		end)
		a += 1
		_a = a
		_b = b
	end
end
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
		if not (i < 3) then
			break
		end
		i += 1
		_i = i
		continue
	end
end
return nil
