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
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 10) then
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
			i += STEP
		else
			_shouldIncrement = true
		end
		if not (i <= TOP) then
			break
		end
		print(i)
	end
end
do
	local i = TOP
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i -= STEP
		else
			_shouldIncrement = true
		end
		if not (i > 0) then
			break
		end
		print(i)
	end
end
do
	local i = TOP
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i -= 1
		else
			_shouldIncrement = true
		end
		if not (i >= HALF) then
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
			i = i + 1
		else
			_shouldIncrement = true
		end
		if not (TOP > i) then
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
			i = 2 + i
		else
			_shouldIncrement = true
		end
		if not (10 >= i) then
			break
		end
		print(i)
	end
end
do
	local i = 9
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i = i - (STEP + 1)
		else
			_shouldIncrement = true
		end
		if not (0 < i) then
			break
		end
		print(i)
	end
end
do
	local i = FIRST
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += -(-2)
		else
			_shouldIncrement = true
		end
		if not (i < LAST) then
			break
		end
		print(i)
	end
end
do
	local i = -3
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 2 ^ 3) then
			break
		end
		print(i)
	end
end
do
	local i = 0x10
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1e1
		else
			_shouldIncrement = true
		end
		if not (i < 1_00) then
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
		if not (i < TOP - 1) then
			break
		end
		print(i)
	end
end
do
	local i = TOP
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i -= -(-STEP)
		else
			_shouldIncrement = true
		end
		if not (i > -TOP) then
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
		if not (i < TOP + 1) then
			break
		end
		if i > 3 then
			break
		end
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
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < LATER) then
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
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += own
			else
				_shouldIncrement = true
			end
			if not (i < own) then
				break
			end
			print(i)
		end
	end
	do
		local inner = 1
		do
			local i = 0
			local _shouldIncrement = false
			while true do
				if _shouldIncrement then
					i += inner
				else
					_shouldIncrement = true
				end
				if not (i < inner) then
					break
				end
				print(i)
			end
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
		run(function()
			return print(i)
		end)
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
		local _continue = false
		repeat
			if i == 99 then
				_continue = true
				break
			end
		until true
		if _continue then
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
		local _exitType, _returns = TS.try(function()
			if i == 2 then
				return TS.TRY_CONTINUE
			end
			if num() > 2 then
				return TS.TRY_BREAK
			end
			i += 1
		end, function()
			return TS.TRY_CONTINUE
		end)
		if _exitType == TS.TRY_BREAK then
			break
		elseif _exitType then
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
		local _exitType, _returns = TS.try(function()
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
					local _exitType_1, _returns_1 = TS.try(function()
						if j > i then
							return TS.TRY_CONTINUE
						end
					end, nil, function()
						print(j)
					end)
					if _exitType_1 then
						_j = j
						continue
					end
					_j = j
				end
			end
			return TS.TRY_CONTINUE
		end, nil, function()
			print(i)
		end)
		if _exitType then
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
