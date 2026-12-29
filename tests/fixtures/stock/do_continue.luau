-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- A `continue` in a `do` still makes the test, also when the test does something.
local n = 0
repeat
	do
		if n == one then
			continue
		end
		print("step", n)
	end
	local _original = n
	n += 1
until not (_original < 3)
print("then", n)
repeat
	do
		if n == 2 then
			continue
		end
		print("step before", n)
	end
	n -= 1
until not (n > 0)
print("then", n)
-- The other way around, and with a call.
local queue = { 3, 0, 2 }
local last
repeat
	do
		if last == 0 then
			continue
		end
		print("taken", last)
	end
	-- ▼ Array.pop ▼
	local _length = #queue
	local _result = queue[_length]
	queue[_length] = nil
	-- ▲ Array.pop ▲
	last = _result
until (last == nil)
-- With `&&`, whose second half is not always asked, and with a call that gets what a step gives.
local tries = 0
local asked = 0
repeat
	do
		if tries == 1 then
			continue
		end
		print("both", tries, asked)
	end
	tries += 1
	local _condition = tries < 4
	if _condition then
		asked += 1
		_condition = asked < 3
	end
until not _condition
print("then", tries, asked)
local function below(value, limit)
	print("below", value, limit)
	return value < limit
end
local given = 0
repeat
	do
		if given > 0 then
			continue
		end
		print("given", given)
	end
	local _original = given
	given += 1
until not below(_original, 2)
-- In a `switch`, in a `try`, and beside a `break` and a `return`.
local function mixed(list)
	local i = 0
	repeat
		do
			local value = list[i + 1]
			repeat
				if value == 1 then
					continue
				end
				if value == 2 then
					print("two")
				end
			until true
			local _exitType, _returns = TS.try(function()
				if value == 3 then
					return TS.TRY_CONTINUE
				end
				if value == 4 then
					return TS.TRY_RETURN, table.pack("returned")
				end
				if value == 5 then
					return TS.TRY_BREAK
				end
			end, nil, function()
				print("finally", value)
			end)
			if _exitType == TS.TRY_RETURN then
				return unpack(_returns, 1, _returns.n)
			elseif _exitType == TS.TRY_BREAK then
				break
			elseif _exitType then
				continue
			end
			print("end", value)
		end
		i += 1
	until not (i < #list)
	return `stopped at {i}`
end
print(mixed({ 1, 2, 3, 0 }), mixed({ 0, 4, 1 }), mixed({ 1, 5, 1 }))
-- A closure keeps the variable of its turn.
local kept = {}
local turn = 0
repeat
	do
		local mine = turn * 2
		table.insert(kept, function()
			return mine
		end)
		if mine > 0 then
			continue
		end
		print("first")
	end
	local _original = turn
	turn += 1
until not (_original < 2)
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
repeat
	do
		local inner = 0
		repeat
			do
				if inner == one then
					continue
				end
				print("inner", outer, inner)
			end
			local _original = inner
			inner += 1
		until not (_original < 2)
		if outer == 0 then
			continue
		end
		print("outer", outer)
	end
	local _original = outer
	outer += 1
until not (_original < 1)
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
	repeat
		do
			if value == 1 then
				continue
			end
			table.insert(seen, value)
		end
		value = TS.await(take())
	until not (value ~= nil)
	local count = 0
	repeat
		do
			if count == 1 then
				continue
			end
			table.insert(seen, count)
		end
		local _original = count
		count += 1
	until not ((TS.await(double(_original))) < 4)
	return seen
end)
double = TS.async(function(n)
	return n * 2
end)
return {
	waits = waits,
}
