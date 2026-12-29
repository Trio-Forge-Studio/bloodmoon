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
		repeat
			if kind == Kind.Skip then
				continue
			end
			if kind == Kind.Stop then
				return table.concat(seen, " ")
			end
			table.insert(seen, "default")
		until true
		table.insert(seen, "after")
	end
	return table.concat(seen, " ")
end
print("kinds", kinds({ Kind.Take, Kind.Skip, Kind.Take, Kind.Stop, Kind.Take }))
for _, n in { 1, 2, 3, FOUR, -5, 6 } do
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
				continue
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
			continue
		end
		print("default", n)
	until true
	print("grouped", n)
end
for _, n in { 1, 2, 3, 4 } do
	repeat
		local _fallthrough = false
		if n == 1 then
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			continue
		end
		if n == 3 then
			break
		end
		if n == 9 then
		end
	until true
	print("no default", n)
end
for _, n in { 1, 2, 3 } do
	repeat
		if n == 1 then
			break
		end
		if n == 2 then
			throwing(function()
				error("two")
			end)
			break
		end
		continue
	until true
	print("only the default", n)
end
-- The name behind the `switch` is the one outside of it.
for _, n in { 1, 2 } do
	local text = "outside"
	repeat
		if n == 1 then
			local text = "inside"
			print(text)
			break
		end
		if n == 2 then
			continue
		end
	until true
	print("names", text)
end
-- One falls into another, or stops early.
for _, n in { 0, 1, 2, 3, 4 } do
	repeat
		local _fallthrough = false
		if n == 0 then
			print("zero")
			_fallthrough = true
		end
		if _fallthrough or n == 1 then
			print("one")
			if n == 1 then
				continue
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
			continue
		end
	until true
	print("through", n)
end
for _, n in { 1, 2, 3 } do
	repeat
		local _caseValue = ask(1)
		if n == _caseValue then
			continue
		end
		local _caseValue_1 = ask(2)
		if n == _caseValue_1 then
			break
		end
	until true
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
		repeat
			if i == 1 then
				i += 1
				continue
			end
			if i == 4 then
				continue
			end
		until true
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
		repeat
			if i == 1 then
				if i > one then
					break
				end
				i += 1
				continue
			end
		until true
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
	repeat
		if left == 2 then
			continue
		end
		if left == 1 then
			break
		end
	until true
	print("while", left)
end
repeat
	do
		left += 1
		repeat
			if left == 2 then
				continue
			end
			if left == 3 then
				if one > 0 then
					break
				end
			end
		until true
		print("do", left)
	end
until not (left < 5)
for _, n in { 0, 1, 2, 3 } do
	repeat
		if n == 1 then
			while left > 0 do
				left -= 1
				if left > 1 then
					continue
				end
				break
			end
			print("left", left)
			break
		end
		if n == 2 then
			for _1, m in { 1, 2 } do
				repeat
					if m == 1 then
						continue
					end
				until true
				print("inner", m)
			end
			continue
		end
	until true
	print("own loop", n)
end
-- A `switch` in a `switch`.
for _, n in { 0, 1, 2, 3 } do
	repeat
		local _fallthrough = false
		if n == 0 then
			_fallthrough = true
		end
		if _fallthrough or n == 1 then
			local _exp = n + one
			repeat
				if _exp == 1 then
					continue
				end
				if _exp == 2 then
					break
				end
			until true
			print("between", n)
			break
		end
		if n == 2 then
			local _exp = n + one
			repeat
				if _exp == 3 then
					print("three")
				end
				if one > 0 then
					continue
				end
			until true
			print("never")
			_fallthrough = true
		end
		if _fallthrough or n == 3 then
			print("fell", n)
		end
	until true
	print("nested", n)
end
-- In a `try`, and one in it.
local function tries(list)
	for _, n in list do
		local _exitType, _returns = TS.try(function()
			repeat
				local _fallthrough = false
				if n == 0 then
					continue
				end
				if n == 1 then
					local _exitType_1, _returns_1 = TS.try(function()
						if one > 0 then
							return TS.TRY_CONTINUE
						end
						fails()
					end, nil, function()
						print("cleaned", n)
					end)
					if _exitType_1 then
						continue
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
					return TS.TRY_RETURN, table.pack("returned")
				end
			until true
			print("in try", n)
		end, function()
			repeat
				if n == 2 then
					print("caught", n)
					continue
				end
			until true
		end, function()
			print("finally", n)
		end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
		end
		print("after try", n)
	end
	return "all"
end
print(tries({ 0, 1, 2, 3, 4, 5 }))
for _, n in { 0, 1, 2, 3, 4 } do
	repeat
		local _fallthrough = false
		if n == 0 then
			local _exitType, _returns = TS.try(function()
				if one > 0 then
					return TS.TRY_CONTINUE
				end
			end, function() end)
			if _exitType then
				continue
			end
			break
		end
		if n == 1 then
			local _exitType, _returns = TS.try(function()
				fails()
			end, function()
				return TS.TRY_CONTINUE
			end)
			if _exitType then
				continue
			end
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			_fallthrough = true
		end
		if _fallthrough or n == 4 then
			local _exitType, _returns = TS.try(function()
				if n < 3 then
					return TS.TRY_BREAK
				end
				return TS.TRY_CONTINUE
			end, nil, function()
				print("cleaned", n)
			end)
			if _exitType == TS.TRY_BREAK then
				break
			elseif _exitType then
				continue
			end
		end
	until true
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
	TS.try(function()
		repeat
			if n == 0 then
				continue
			end
		until true
	end, function() end)
	continue
end
-- All clauses are one, and what it declares is not for the code after the `switch`.
for _, n in { 0, 1 } do
	local held = "outside"
	repeat
		if n == 5 then
		end
		local held = "inside"
		if n == 0 then
			continue
		end
		print(held, n)
	until true
	print(held, n)
end
local function spawns(list)
	local out = {}
	local _arg0_1 = function(n)
		for _, m in { n, n + 1 } do
			repeat
				if m == 2 then
					continue
				end
			until true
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
