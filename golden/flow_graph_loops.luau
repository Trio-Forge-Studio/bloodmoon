-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Types around loops: what comes back round joins what came in.
local function last(item)
	local at = item
	local found = item
	while at do
		found = at
		at = at.next
	end
	return { at, found }
end
local function kept(s, n)
	if s == nil then
		return 0
	end
	local sum = 0
	do
		local i = 0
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
			sum += #s
		end
	end
	return sum
end
local function lost(s, n)
	local total = 0
	do
		local i = 0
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
			if s ~= nil then
				total += #s
			end
			s = if i > 2 then nil else "x"
			local now = s
			print(now)
		end
	end
	return s
end
local function grows(n)
	local x = 0
	while n > 0 do
		local before = x
		if n > 5 then
			x = "a"
		elseif n > 3 then
			x = true
		end
		n -= 1
		print(before)
	end
	return x
end
local function breaks(list)
	local found
	for _, x in list do
		if x == nil then
			continue
		end
		found = x
		if x > 3 then
			break
		end
	end
	return found
end
local function twice(limit)
	local value
	repeat
		do
			value = if value == nil then 1 else value + 1
		end
	until not (value < limit)
	return value
end
local function forever()
	local n = 1
	while true do
		if n > 10 then
			break
		end
		n += 1
	end
	return n
end
local function nested(grid)
	local best
	for _, row in grid do
		for _1, cell in row do
			if not cell then
				continue
			end
			if not best or cell.value > best.value then
				best = cell
			end
		end
		if best then
			print(best.value)
		end
	end
	return best
end
local function states(n)
	local state = "start"
	while state ~= "end" do
		if state == "start" then
			state = "middle"
		else
			state = if n > 0 then "end" else "start"
		end
	end
	return state
end
print(last({
	value = 1,
}), kept("a", 2), (lost("a", 2)), grows(7), (breaks({ 1, 5 })), twice(3), forever())
print((nested({ { {
	value = 1,
} } })), states(1))
return nil
