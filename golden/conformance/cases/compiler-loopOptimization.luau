-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < limit) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 9007199254740991 + 1) then
			break
		end
		print(i)
		break
	end
end
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
		if not (i < limit) then
			break
		end
		task.defer(function()
			return print(i)
		end)
		while math.random() > 0.5 do
			if math.random() > 0.9 then
				continue
			end
			print(i)
		end
		if i == 1 then
			_i = i
			continue
		end
		print(i)
		_i = i
	end
end
return nil
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local values = { 1, 2, 3, 4 }
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < #values) then
			break
		end
		values[#values] = nil
	end
end
return nil
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function getLimit()
	return 3
end
local limit = getLimit()
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < limit) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function getLimit()
	return 3
end
local limit = getLimit()
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < limit) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 7
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function bounds()
	return {
		limit = 3,
	}
end
local limit = bounds().limit
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < limit) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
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
		i = 5
		_i = i
	end
end
return nil
-- CASE 9
-- Compiled with roblox-ts v3.0.0-dev-d850993
local condition = 2
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (condition < 3) then
			break
		end
		condition += 1
		print(i)
	end
end
return nil
-- CASE 10
-- Compiled with roblox-ts v3.0.0-dev-d850993
local remaining = 3
do
	local i = 3
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			remaining -= 1
		else
			_shouldIncrement = true
		end
		if not (i > 0) then
			break
		end
		if remaining == 1 then
			break
		end
		print(i)
	end
end
return nil
-- CASE 11
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function getLimit()
	print("check")
	return 3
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
		if not (i < getLimit() + 1) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 12
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function limit()
	print("limit")
	return 2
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
		if not (i < limit()) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 13
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function step()
	print("step")
	return 1
end
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += step()
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 14
-- Compiled with roblox-ts v3.0.0-dev-d850993
local limit = 2.5
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < limit) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 15
-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local i = 0.5
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 16
-- Compiled with roblox-ts v3.0.0-dev-d850993
local source = {
	value = 3,
}
local alias = source
alias.value = 2.5
local function getLimit()
	return source.value
end
local limit = getLimit()
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < limit) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 17
-- Compiled with roblox-ts v3.0.0-dev-d850993
local source = {
	limit = 3,
}
local alias = source
alias.limit = 2.5
local limit = source.limit
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < limit) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 18
-- Compiled with roblox-ts v3.0.0-dev-d850993
local source = {
	start = 0,
}
local alias = source
alias.start = 0.5
local start = source.start
do
	local i = start
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 19
-- Compiled with roblox-ts v3.0.0-dev-d850993
local source = {
	step = 1,
}
local alias = source
alias.step = -1
local step = source.step
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += step
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		print(i)
		break
	end
end
return nil
-- CASE 20
-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local i = 1
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i = i * 2
		else
			_shouldIncrement = true
		end
		if not (i < 8) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 21
-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local i = 1
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i *= 2
		else
			_shouldIncrement = true
		end
		if not (i < 4) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 22
-- Compiled with roblox-ts v3.0.0-dev-d850993
local initial = 3
local limit = initial
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < limit) then
			break
		end
		limit -= 1
	end
end
return nil
-- CASE 23
-- Compiled with roblox-ts v3.0.0-dev-d850993
local limit = 3
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < limit) then
			break
		end
		limit -= 1
	end
end
return nil
-- CASE 24
-- Compiled with roblox-ts v3.0.0-dev-d850993
local Resources = {}
do
	local _container = Resources
	local LIMIT = 3
	_container.LIMIT = LIMIT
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
		if not (i < Resources.LIMIT) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 25
-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i = 1 - i
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		print(i)
		break
	end
end
return nil
-- CASE 26
-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			local _ = i + 1
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		print(i)
		break
	end
end
return nil
-- CASE 27
-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			local _ = -i
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		print(i)
		break
	end
end
return nil
-- CASE 28
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function run(limit)
	if limit == nil then
		limit = 3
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
			if not (i < limit) then
				break
			end
			limit -= 1
		end
	end
end
run()
return nil
-- CASE 29
-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i = 1
		else
			_shouldIncrement = true
		end
		if not (i < 2) then
			break
		end
		print(i)
		break
	end
end
return nil
-- CASE 30
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function getInitial()
	return 1
end
local initial = getInitial()
local limit = initial + initial
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < limit) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 31
-- Compiled with roblox-ts v3.0.0-dev-d850993
local step
local function run()
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += step
			else
				_shouldIncrement = true
			end
			if not (i < 1) then
				break
			end
			print(i)
			break
		end
	end
end
run()
step = 1
return nil
-- CASE 32
-- Compiled with roblox-ts v3.0.0-dev-d850993
local pair
local _iterator = iterator
while true do
	local _v = { _iterator() }
	if _v[1] == nil then
		break
	end
	pair = _v
	print(pair[2])
end
return nil
-- CASE 33
-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 9007199254740992) then
			break
		end
		print(i)
		break
	end
end
return nil
-- CASE 34
-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local i = 3
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i -= 1
		else
			_shouldIncrement = true
		end
		if not (i < 0) then
			break
		end
		print(i)
	end
end
return nil
-- CASE 35
-- Compiled with roblox-ts v3.0.0-dev-d850993
local step = 0
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += step
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		print(i)
		break
	end
end
return nil
-- CASE 36
-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 0
		else
			_shouldIncrement = true
		end
		if not (i < 1) then
			break
		end
		print(i)
		break
	end
end
return nil
-- CASE 37
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 1 + 1 do
	print(i)
end
return nil
-- CASE 38
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 4, 1 + 1 do
	print(i)
end
return nil
-- CASE 39
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 2 do
	print(i)
end
return nil
-- CASE 40
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 4, 2 do
	print(i)
end
return nil
-- CASE 41
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 2 do
	print(i)
end
return nil
-- CASE 42
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 2 do
	print(i)
end
return nil
-- CASE 43
-- Compiled with roblox-ts v3.0.0-dev-d850993
local baseLimit = 3
local limit = baseLimit
for i = 0, limit - 1 do
	print(i)
end
return nil
-- CASE 44
-- Compiled with roblox-ts v3.0.0-dev-d850993
local baseLimit = 2
local limit = baseLimit * 3 - 1
for i = 0, limit - 1 do
	print(i)
end
return nil
-- CASE 45
-- Compiled with roblox-ts v3.0.0-dev-d850993
local limit = 3
for i = 0, limit - 1 do
	print(i)
end
return nil
-- CASE 46
-- Compiled with roblox-ts v3.0.0-dev-d850993
local MAX_SLOTS = 10
for slot = 0, MAX_SLOTS - 1 do
	print(slot)
end
return nil
-- CASE 47
-- Compiled with roblox-ts v3.0.0-dev-d850993
local start = 1
local limit = 3
for i = start, limit do
	print(i)
end
return nil
-- CASE 48
-- Compiled with roblox-ts v3.0.0-dev-d850993
local limit = 3
for i = 0, limit - 1 do
	print(i)
end
return nil
-- CASE 49
-- Compiled with roblox-ts v3.0.0-dev-d850993
local step = 2
for i = 0, 4, step do
	print(i)
end
return nil
-- CASE 50
-- Compiled with roblox-ts v3.0.0-dev-d850993
local step = 2
for i = 5, 1, -step do
	print(i)
end
return nil
-- CASE 51
-- Compiled with roblox-ts v3.0.0-dev-d850993
local start = 3
local limit = -2
for i = start, limit + 1, -2 do
	print(i)
end
return nil
-- CASE 52
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 3, 1, -1 do
	print(i)
end
return nil
-- CASE 53
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 4, 0, -2 do
	print(i)
end
return nil
-- CASE 54
-- Compiled with roblox-ts v3.0.0-dev-d850993
local limit = 3
for i = 0, limit - 1 do
	print(i)
end
return nil
-- CASE 55
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0x10, 19 do
	print(i)
end
return nil
-- CASE 56
-- Compiled with roblox-ts v3.0.0-dev-d850993
local limit = 3
for i = 0, -limit + 1, -1 do
	print(i)
end
return nil
-- CASE 57
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = -1, -3, -1 do
	print(i)
end
return nil
-- CASE 58
-- Compiled with roblox-ts v3.0.0-dev-d850993
local step = -1
for i = 3, 1, step do
	print(i)
end
return nil
-- CASE 59
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = -0, 0 do
	print(1 / i)
end
return nil
-- CASE 60
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 2 do
	print(i)
end
return nil
-- CASE 61
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 2 do
	print(i)
end
return nil
-- CASE 62
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 2 do
	print(i)
end
return nil
-- CASE 63
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 2 do
	print(i)
end
return nil
-- CASE 64
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 2 do
	print(i)
end
return nil
-- CASE 65
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 2 do
	print(i)
end
return nil
-- CASE 66
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 2 do
	print(i)
end
return nil
-- CASE 67
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 0, 3 do
	print(i)
end
return nil
-- CASE 68
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 3, 1, -1 do
	print(i)
end
return nil
-- CASE 69
-- Compiled with roblox-ts v3.0.0-dev-d850993
for i = 3, 0, -1 do
	print(i)
end
return nil
-- CASE 70
-- Compiled with roblox-ts v3.0.0-dev-d850993
local initial = 1
local limit = initial + initial
for i = 0, limit - 1 do
	print(i)
end
return nil
