-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- A `continue` in a `do` still makes the test, also when the test does something.
local n = 0
do
	local _again = false
	while true do
		if _again then
			local _original = n
			n += 1
			if not (_original < 3) then
				break
			end
		else
			_again = true
		end
		if n == one then
			continue
		end
		print("step", n)
	end
end
print("then", n)
do
	local _again = false
	while true do
		if _again then
			n -= 1
			if not (n > 0) then
				break
			end
		else
			_again = true
		end
		if n == 2 then
			continue
		end
		print("step before", n)
	end
end
print("then", n)
-- The other way around, and with a call.
local queue = { 3, 0, 2 }
local last
do
	local _again = false
	while true do
		if _again then
			-- ▼ Array.pop ▼
			local _length = #queue
			local _result = queue[_length]
			queue[_length] = nil
			-- ▲ Array.pop ▲
			last = _result
			if (last == nil) then
				break
			end
		else
			_again = true
		end
		if last == 0 then
			continue
		end
		print("taken", last)
	end
end
-- With `&&`, whose second half is not always asked, and with a call that gets what a step gives.
local tries = 0
local asked = 0
do
	local _again = false
	while true do
		if _again then
			tries += 1
			local _condition = tries < 4
			if _condition then
				asked += 1
				_condition = asked < 3
			end
			if not _condition then
				break
			end
		else
			_again = true
		end
		if tries == 1 then
			continue
		end
		print("both", tries, asked)
	end
end
print("then", tries, asked)
local function below(value, limit)
	print("below", value, limit)
	return value < limit
end
local given = 0
do
	local _again = false
	while true do
		if _again then
			local _original = given
			given += 1
			if not below(_original, 2) then
				break
			end
		else
			_again = true
		end
		if given > 0 then
			continue
		end
		print("given", given)
	end
end
-- In a `switch`, in a `try`, and beside a `break` and a `return`.
local function mixed(list)
	local i = 0
	do
		local _again = false
		while true do
			if _again then
				i += 1
				if not (i < #list) then
					break
				end
			else
				_again = true
			end
			local value = list[i + 1]
			if value == 1 then
				continue
			elseif value == 2 then
				print("two")
			end
			local _success, _left, _value = xpcall(function()
				if value == 3 then
					return "continue"
				end
				if value == 4 then
					return "return", "returned"
				end
				if value == 5 then
					return "break"
				end
			end, TS.keep)
			local _thrown = not _success and TS.kept(_left)
			print("finally", value)
			if not _success then
				error(TS.rethrown(_left, _thrown), 0)
			elseif _left == "return" then
				return _value
			elseif _left == "break" then
				break
			elseif _left then
				continue
			end
			print("end", value)
		end
	end
	return `stopped at {i}`
end
print(mixed({ 1, 2, 3, 0 }), mixed({ 0, 4, 1 }), mixed({ 1, 5, 1 }))
-- A closure keeps the variable of its turn.
local kept = {}
local turn = 0
do
	local _again = false
	while true do
		if _again then
			local _original = turn
			turn += 1
			if not (_original < 2) then
				break
			end
		else
			_again = true
		end
		local mine = turn * 2
		table.insert(kept, function()
			return mine
		end)
		if mine > 0 then
			continue
		end
		print("first")
	end
end
local _arg0 = function(f)
	return f()
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#kept)
for _k, _v in kept do
	_newValue[_k] = _arg0(_v, _k - 1, kept)
end
-- ▲ ReadonlyArray.map ▲
print(table.concat(_newValue, " "))
-- One in another.
local outer = 0
do
	local _again = false
	while true do
		if _again then
			local _original = outer
			outer += 1
			if not (_original < 1) then
				break
			end
		else
			_again = true
		end
		local inner = 0
		do
			local _again_1 = false
			while true do
				if _again_1 then
					local _original = inner
					inner += 1
					if not (_original < 2) then
						break
					end
				else
					_again_1 = true
				end
				if inner == one then
					continue
				end
				print("inner", outer, inner)
			end
		end
		if outer == 0 then
			continue
		end
		print("outer", outer)
	end
end
-- Without a `continue` of its own, and with a test that only asks, it stays as it was.
local left = 2
repeat
	do
		for _, x in { 1, 2 } do
			if x == one then
				continue
			end
			print("own loop", x)
		end
	end
	local _original = left
	left -= 1
until not (_original > 0)
repeat
	do
		left += 1
		if left == 0 then
			continue
		end
		print("asks", left)
	end
until not (left < 2)
-- What waits in the test. Nothing else runs meanwhile, so the order is the same on both sides.
local double
local waits = TS.async(function(list)
	local take = TS.async(function()
		return table.remove(list, 1)
	end)
	local seen = {}
	local value = 0
	do
		local _again = false
		while true do
			if _again then
				value = TS.await(take())
				if not (value ~= nil) then
					break
				end
			else
				_again = true
			end
			if value == 1 then
				continue
			end
			table.insert(seen, value)
		end
	end
	local count = 0
	do
		local _again = false
		while true do
			if _again then
				local _original = count
				count += 1
				if not ((TS.await(double(_original))) < 4) then
					break
				end
			else
				_again = true
			end
			if count == 1 then
				continue
			end
			table.insert(seen, count)
		end
	end
	return seen
end)
double = TS.async(function(n)
	return n * 2
end)
return {
	waits = waits,
}
