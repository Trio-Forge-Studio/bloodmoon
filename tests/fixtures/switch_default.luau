-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- A `default` with cases after it: those cases are reached, and a clause falls into the one written after it.
local FOUR = 4
local Kind = {
	Small = "small",
	Large = "large",
	Other = "other",
}
local function middle(kind)
	repeat
		if kind == "x" then
			return 1
		end
		if kind ~= "y" and kind ~= "z" then
			return 2
		end
		if kind == "y" then
			return 3
		end
		if kind == "z" then
			return 4
		end
	until true
end
for _, kind in { "x", "y", "z", "w" } do
	print("middle", kind, middle(kind))
end
local function first(n)
	local seen = {}
	repeat
		local _fallthrough = false
		if n ~= 1 and n ~= 2 and n ~= 3 then
			table.insert(seen, "default")
			_fallthrough = true
		end
		if _fallthrough or n == 1 then
			table.insert(seen, "one")
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			table.insert(seen, "two")
			break
		end
		if n == 3 then
			table.insert(seen, "three")
		end
	until true
	return table.concat(seen, " ")
end
for _, n in { 0, 1, 2, 3 } do
	print("first", n, first(n))
end
local function through(n)
	local seen = {}
	local _exp = n
	repeat
		local _fallthrough = false
		if _exp == 1 then
			table.insert(seen, "one")
			_fallthrough = true
		end
		if _fallthrough or _exp == 2 then
			table.insert(seen, "two")
			_fallthrough = true
		end
		if _fallthrough or _exp ~= FOUR and _exp ~= -5 then
			table.insert(seen, "default")
			if n > 5 then
				break
			end
			_fallthrough = true
		end
		if _fallthrough or _exp == FOUR then
			table.insert(seen, "four")
			_fallthrough = true
		end
		if _fallthrough or _exp == -5 then
			table.insert(seen, "five")
		end
	until true
	return table.concat(seen, " ")
end
for _, n in { 1, 2, 3, 4, -5, 6 } do
	print("through", n, through(n))
end
-- Clauses with nothing of their own.
local function grouped(n)
	repeat
		local _fallthrough = false
		if n == 1 then
			_fallthrough = true
		end
		if _fallthrough or n ~= 2 and n ~= 3 and n ~= 4 then
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			return "one, two or another"
		end
		if n == 3 then
			_fallthrough = true
		end
		if _fallthrough or n == 4 then
			return "three or four"
		end
	until true
end
for _, n in { 1, 2, 3, 4, 5 } do
	print("grouped", n, grouped(n))
end
local function alone(n)
	repeat
		local _fallthrough = false
		if n ~= 1 and n ~= 2 then
			return "another"
		end
		if n == 1 then
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
		end
	until true
	return "one or two"
end
for _, n in { 1, 2, 3 } do
	print("alone", n, alone(n))
end
local function nothing(n)
	repeat
		if n == 1 then
			return "one"
		end
	until true
	return "nothing"
end
for _, n in { 1, 2, 3 } do
	print("nothing", n, nothing(n))
end
local function kinds(kind)
	local _exp = kind
	repeat
		if _exp ~= Kind.Small and _exp ~= Kind.Large then
			local name = "neither"
			return name
		end
		if _exp == Kind.Small then
			local name = "small"
			return name
		end
		if _exp == Kind.Large then
			return "large"
		end
	until true
end
for _, kind in { Kind.Small, Kind.Large, Kind.Other } do
	print("kinds", kinds(kind))
end
-- All labels are asked for before the `default` is taken, each once, and none after the one that is right.
local function ask(n)
	print("asked for", n)
	return n
end
local function asked(n)
	local _exp = n
	repeat
		local _fallthrough = false
		local _caseValue = ask(1)
		if _exp == _caseValue then
			print("one")
			_fallthrough = true
		end
		local _case = 0
		if not _fallthrough then
			local _caseValue_1 = ask(2)
			if _exp == _caseValue_1 then
				_case = 1
			elseif _exp == 3 then
				_case = 2
			else
				local _caseValue_2 = ask(4)
				if _exp == _caseValue_2 then
					_case = 3
				end
			end
		end
		if _fallthrough or _case == 0 then
			print("default")
			break
		end
		if _case == 1 then
			print("two")
			_fallthrough = true
		end
		if _fallthrough or _case == 2 then
			print("three")
			break
		end
		if _case == 3 then
			print("four")
		end
	until true
end
for _, n in { 1, 2, 3, 4, 5 } do
	asked(n)
end
local function askedFirst(n)
	local _exp = n
	repeat
		local _fallthrough = false
		local _case = 0
		local _caseValue = ask(1)
		if _exp == _caseValue then
			_case = 1
		else
			local _caseValue_1 = limits.low
			if _exp == _caseValue_1 then
				_case = 2
			else
				local _caseValue_2 = limits.high
				if _exp == _caseValue_2 then
					_case = 3
				end
			end
		end
		if _case == 0 then
			print("default")
			_fallthrough = true
		end
		if _fallthrough or _case == 1 then
			print("one")
			break
		end
		if _case == 2 then
			print("low")
			break
		end
		if _case == 3 then
			print("high")
		end
	until true
end
for _, n in { 0, 1, 2, 3 } do
	askedFirst(n)
end
local function changed(n)
	local limit = 2
	local _exp = n
	repeat
		local _fallthrough = false
		local _case = 0
		local _caseValue = limit
		if _exp == _caseValue then
			_case = 1
		elseif _exp == one then
			_case = 2
		end
		if _case == 0 then
			limit = n
			n = 100
			_fallthrough = true
		end
		if _fallthrough or _case == 1 then
			n += 1
			break
		end
		if _case == 2 then
			n -= 1
		end
	until true
	return { n, limit }
end
for _, n in { 1, 2, 3 } do
	print("changed", n, table.concat(changed(n), " "))
end
-- What one clause declares and another uses, when it was fallen into.
local function shared(n)
	repeat
		local _fallthrough = false
		local a
		if n == 1 then
			a = "a"
			_fallthrough = true
		end
		local b, get
		if _fallthrough or n ~= 2 and n ~= 3 then
			if n == 1 then
				a = `{a}b`
			end
			b = "c"
			get = function()
				return `{b}!`
			end
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			if n == 2 then
				return "two"
			end
			b = `{b}d`
			return if n == 1 then `{a} {b} {get()}` else `{b} {get()}`
		end
		if n == 3 then
			return "three"
		end
	until true
end
for _, n in { 0, 1, 2, 3 } do
	print("shared", n, shared(n))
end
-- One inside another, in loops and in a `try`.
local function inside(n, m)
	repeat
		if n ~= 1 then
			repeat
				if m ~= 1 then
					return "neither"
				end
				if m == 1 then
					break
				end
			until true
			return "m"
		end
		if n == 1 then
			return "n"
		end
	until true
end
print("inside", inside(1, 1), inside(2, 1), inside(2, 2))
local function loops(list)
	local seen = {}
	for _, n in list do
		local _exitType, _returns = TS.try(function()
			repeat
				local _fallthrough = false
				if n ~= 1 and n ~= 2 then
					table.insert(seen, "default")
					break
				end
				if n == 1 then
					table.insert(seen, "one")
					_fallthrough = true
				end
				if _fallthrough or n == 2 then
					if n == 2 then
						return TS.TRY_RETURN, table.pack(table.concat(seen, " "))
					end
				end
			until true
			table.insert(seen, "after")
		end, function() end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
		end
	end
	return "all"
end
print("loops", loops({ 0, 1, 2, 3 }))
local function text(value)
	local _exp = type(value) == "nil"
	repeat
		if _exp ~= true and _exp ~= false then
			return "never"
		end
		if _exp == true then
			return "nothing"
		end
		if _exp == false then
			return `{value}`
		end
	until true
end
return {
	text = text,
}
