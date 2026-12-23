-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Variables whose type follows what is assigned to them.
local function plain(n)
	local x
	local before = x
	x = n
	local number = x
	x = "text"
	local text = x
	if n > 1 then
		x = true
	end
	return { before, number, text, x }
end
local function lists(n)
	local list = {}
	table.insert(list, n)
	local one = list
	table.insert(list, "a")
	local both = list
	local other = {}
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
			table.insert(other, i)
		end
	end
	local numbers = other
	other = { "b" }
	return { one, both, numbers, other }
end
local function indexed(n)
	local list = {}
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
			list[i + 1] = i * 2
		end
	end
	return list
end
local function undefinedFirst(n)
	local best = nil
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
			if best == nil or i > best then
				best = i
			end
		end
	end
	return best
end
local function branches(flag)
	local out
	if flag then
		out = 1
	else
		out = "one"
	end
	local f = function(x)
		return x
	end
	return f(out)
end
print(plain(2), lists(2), indexed(3), (undefinedFirst(3)), branches(true))
return nil
