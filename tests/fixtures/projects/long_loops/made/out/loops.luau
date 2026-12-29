-- Compiled with roblox-ts v3.0.0-dev-d850993
local fns = {}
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
		table.insert(fns, function()
			return i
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
		if not (i < 10) then
			break
		end
		if i == 3 then
			i += 1
		end
		if i == 5 then
			_i = i
			continue
		end
		print(i)
		_i = i
	end
end
do
	local i = 0
	local j = 10
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			local _original = i
			i += 1
			local _original_1 = j
			j -= 1
		else
			_shouldIncrement = true
		end
		if not (i < j) then
			break
		end
		print(i, j)
	end
end
local k = 0
while k < 3 do
	k += 1
end
while true do
	break
end
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 2
		else
			_shouldIncrement = true
		end
		if not (i <= 10) then
			break
		end
		print(i)
	end
end
do
	local i = 5
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i -= 1
		else
			_shouldIncrement = true
		end
		if not (i >= 0) then
			break
		end
		for _, f in fns do
			if f() == i then
				break
			end
		end
	end
end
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
local n = 4
do
	local i = 1
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < n) then
			break
		end
		print(i)
	end
end
local m = 4
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < m) then
			break
		end
		m -= 1
	end
end
for c in string.gmatch("abc", utf8.charpattern) do
	print(c)
end
for _, _binding in { {
	a = 1,
	b = 2,
} } do
	local a = _binding.a
	local b = _binding.b
	print(a, b)
end
for _, _binding in { { 1, 2 } } do
	local x = _binding[1]
	local y = _binding[2]
	print(x, y)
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
		table.insert(fns, function()
			i += 1
			return i
		end)
		if i > 1 then
			_i = i
			continue
		end
		print(i)
		_i = i
	end
end
local w = 0
while true do
	w += 1
	if w > 5 then
		break
	else
		continue
	end
end
return nil
