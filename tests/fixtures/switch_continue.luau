-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- A `continue` in a `switch` goes on with the loop around it, whatever comes after the `switch`.
local FOUR = 4
local Kind = {
	Skip = "skip",
	Take = "take",
	Stop = "stop",
}
local function ask(n)
	return n * one
end
local function throwing(f)
	local ok = pcall(f)
	print("threw", not ok)
end
-- Each clause ends by itself, so the `switch` needs no loop of its own.
local function kinds(list)
	local seen = {}
	for _, kind in list do
		if kind == Kind.Skip then
			continue
		elseif kind == Kind.Stop then
			return table.concat(seen, " ")
		else
			table.insert(seen, "default")
		end
		table.insert(seen, "after")
	end
	return table.concat(seen, " ")
end
print("kinds", kinds({ Kind.Take, Kind.Skip, Kind.Take, Kind.Stop, Kind.Take }))
for _, n in { 1, 2, 3, FOUR, -5, 6 } do
	local _continue = false
	repeat
		local _fallthrough = false
		if n == 1 then
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			local text = "one or two"
			print(text)
			break
		end
		if n == FOUR then
			if one > 0 then
				_continue = true
				break
			end
			print("never")
			break
		end
		if n == -5 then
			print("minus five")
			_fallthrough = true
		end
		if _fallthrough or n == 7 then
		end
		if n == 6 then
			_continue = true
			break
		end
		print("default", n)
	until true
	if _continue then
		continue
	end
	print("grouped", n)
end
for _, n in { 1, 2, 3, 4 } do
	if n == 1 or n == 2 then
		continue
	elseif n == 3 then
	end
	print("no default", n)
end
for _, n in { 1, 2, 3 } do
	if n == 1 then
	elseif n == 2 then
		throwing(function()
			error("two", 0)
		end)
	else
		continue
	end
	print("only the default", n)
end
-- The name behind the `switch` is the one outside of it.
for _, n in { 1, 2 } do
	local text = "outside"
	if n == 1 then
		local text = "inside"
		print(text)
	elseif n == 2 then
		continue
	end
	print("names", text)
end
-- One falls into another, or stops early.
for _, n in { 0, 1, 2, 3, 4 } do
	local _continue = false
	repeat
		local _fallthrough = false
		if n == 0 then
			print("zero")
			_fallthrough = true
		end
		if _fallthrough or n == 1 then
			print("one")
			if n == 1 then
				_continue = true
				break
			end
			break
		end
		if n == 2 then
			_fallthrough = true
		end
		if _fallthrough or n == 4 then
			if n == 2 then
				break
			end
			_continue = true
			break
		end
	until true
	if _continue then
		continue
	end
	print("through", n)
end
for _, n in { 1, 2, 3 } do
	local _continue = false
	repeat
		local _caseValue = ask(1)
		if n == _caseValue then
			_continue = true
			break
		end
		local _caseValue_1 = ask(2)
		if n == _caseValue_1 then
			break
		end
	until true
	if _continue then
		continue
	end
	print("asked", n)
end
-- The other loops.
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
		if i == 1 then
			i += 1
			_i = i
			continue
		elseif i == 4 then
			_i = i
			continue
		end
		print("for", i)
		_i = i
	end
end
local kept = {}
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
		if not (i < 4) then
			break
		end
		table.insert(kept, function()
			return i
		end)
		local _continue = false
		repeat
			if i == 1 then
				if i > one then
					break
				end
				i += 1
				_continue = true
				break
			end
		until true
		if _continue then
			_i = i
			continue
		end
		print("kept", i)
		_i = i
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
print("kept", table.concat(_newValue, " "))
local left = 4
while left > 0 do
	left -= 1
	if left == 2 then
		continue
	elseif left == 1 then
	end
	print("while", left)
end
repeat
	do
		left += 1
		local _continue = false
		repeat
			if left == 2 then
				_continue = true
				break
			end
			if left == 3 then
				if one > 0 then
					break
				end
			end
		until true
		if _continue then
			continue
		end
		print("do", left)
	end
until not (left < 5)
for _, n in { 0, 1, 2, 3 } do
	if n == 1 then
		while left > 0 do
			left -= 1
			if left > 1 then
				continue
			end
			break
		end
		print("left", left)
	elseif n == 2 then
		for _1, m in { 1, 2 } do
			if m == 1 then
				continue
			end
			print("inner", m)
		end
		continue
	end
	print("own loop", n)
end
-- A `switch` in a `switch`.
for _, n in { 0, 1, 2, 3 } do
	local _continue = false
	repeat
		local _fallthrough = false
		if n == 0 then
			_fallthrough = true
		end
		if _fallthrough or n == 1 then
			local _exp = n + one
			if _exp == 1 then
				_continue = true
				break
			elseif _exp == 2 then
			end
			print("between", n)
			break
		end
		if n == 2 then
			local _exp = n + one
			local _continue_1 = false
			repeat
				if _exp == 3 then
					print("three")
				end
				if one > 0 then
					_continue_1 = true
					break
				end
			until true
			if _continue_1 then
				_continue = true
				break
			end
			print("never")
			_fallthrough = true
		end
		if _fallthrough or n == 3 then
			print("fell", n)
		end
	until true
	if _continue then
		continue
	end
	print("nested", n)
end
-- In a `try`, and one in it.
local function tries(list)
	for _, n in list do
		local _success, _left, _value = pcall(function()
			local _continue = false
			repeat
				local _fallthrough = false
				if n == 0 then
					_continue = true
					break
				end
				if n == 1 then
					local _success_1, _left_1 = xpcall(function()
						if one > 0 then
							return true
						end
						fails()
					end, TS.keep)
					local _thrown = not _success_1 and TS.kept(_left_1)
					print("cleaned", n)
					if not _success_1 then
						error(TS.rethrown(_left_1, _thrown), 0)
					elseif _left_1 then
						_continue = true
						break
					end
					break
				end
				if n == 2 then
					fails()
					_fallthrough = true
				end
				if _fallthrough or n == 3 then
					break
				end
				if n == 4 then
					return "return", "returned"
				end
			until true
			if _continue then
				return "continue"
			end
			print("in try", n)
		end)
		local _thrown
		if not _success then
			_success, _left, _value = xpcall(function()
				if n == 2 then
					print("caught", n)
					return "continue"
				end
			end, TS.keep)
			_thrown = not _success and TS.kept(_left)
		end
		print("finally", n)
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left == "return" then
			return _value
		elseif _left then
			continue
		end
		print("after try", n)
	end
	return "all"
end
print(tries({ 0, 1, 2, 3, 4, 5 }))
for _, n in { 0, 1, 2, 3, 4 } do
	local _continue = false
	repeat
		local _fallthrough = false
		if n == 0 then
			local _success, _left = pcall(function()
				if one > 0 then
					return true
				end
			end)
			if _success and _left then
				_continue = true
				break
			end
			break
		end
		if n == 1 then
			local _success = pcall(function()
				fails()
			end)
			if not _success then
				_continue = true
				break
			end
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			_fallthrough = true
		end
		if _fallthrough or n == 4 then
			local _success, _left = xpcall(function()
				if n < 3 then
					return "break"
				end
				return "continue"
			end, TS.keep)
			local _thrown = not _success and TS.kept(_left)
			print("cleaned", n)
			if not _success then
				error(TS.rethrown(_left, _thrown), 0)
			elseif _left == "break" then
				break
			elseif _left then
				_continue = true
				break
			end
		end
	until true
	if _continue then
		continue
	end
	print("try in it", n)
end
-- Nothing is left of the turn, so to leave the `switch` is enough.
for _, n in { 0, 1, 2 } do
	if n > 0 then
		repeat
			if n == 1 then
				continue
			end
			print("last", n)
		until true
	end
end
for _, n in { 0, 1 } do
	pcall(function()
		repeat
			if n == 0 then
				continue
			end
		until true
	end)
	continue
end
-- All clauses are one, and what it declares is not for the code after the `switch`.
for _, n in { 0, 1 } do
	local held = "outside"
	do
		local held = "inside"
		if n == 0 then
			continue
		end
		print(held, n)
	end
	print(held, n)
end
local function spawns(list)
	local out = {}
	local _arg0_1 = function(n)
		for _, m in { n, n + 1 } do
			if m == 2 then
				continue
			end
			table.insert(out, m)
		end
	end
	for _k, _v in list do
		_arg0_1(_v, _k - 1, list)
	end
	return out
end
return {
	spawns = spawns,
}
