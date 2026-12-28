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
		return 2
	until true
end
for _, kind in { "x", "y", "z", "w" } do
	print("middle", kind, middle(kind))
end
local function first(n)
	local seen = {}
	repeat
		table.insert(seen, "default")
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
		end
		table.insert(seen, "default")
		if n > 5 then
			break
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
		if n == 1 then
		end
	until true
end
for _, n in { 1, 2, 3, 4, 5 } do
	print("grouped", n, grouped(n))
end
local function alone(n)
	repeat
		return "another"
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
		do
			local name = "neither"
			return name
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
		local _caseValue = ask(1)
		if _exp == _caseValue then
			print("one")
		end
		print("default")
		break
	until true
end
for _, n in { 1, 2, 3, 4, 5 } do
	asked(n)
end
local function askedFirst(n)
	local _exp = n
	repeat
		print("default")
	until true
end
for _, n in { 0, 1, 2, 3 } do
	askedFirst(n)
end
local function changed(n)
	local limit = 2
	local _exp = n
	repeat
		limit = n
		n = 100
	until true
	return { n, limit }
end
for _, n in { 1, 2, 3 } do
	print("changed", n, table.concat(changed(n), " "))
end
-- What one clause declares and another uses, when it was fallen into.
local function shared(n)
	repeat
		local a
		if n == 1 then
			a = "a"
		end
		if n == 1 then
			a = `{a}b`
		end
		local b = "c"
		local get = function()
			return `{b}!`
		end
	until true
end
for _, n in { 0, 1, 2, 3 } do
	print("shared", n, shared(n))
end
-- One inside another, in loops and in a `try`.
local function inside(n, m)
	repeat
		repeat
			return "neither"
		until true
		return "m"
	until true
end
print("inside", inside(1, 1), inside(2, 1), inside(2, 2))
local function loops(list)
	local seen = {}
	for _, n in list do
		TS.try(function()
			repeat
				table.insert(seen, "default")
				break
			until true
			table.insert(seen, "after")
		end, function() end)
	end
	return "all"
end
print("loops", loops({ 0, 1, 2, 3 }))
local function text(value)
	local _exp = type(value) == "nil"
	repeat
		return "never"
	until true
end
return {
	text = text,
}
