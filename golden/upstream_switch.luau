-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Cases reported against roblox-ts since September 2026, in our own words. What stock does is
-- expected here even where it is wrong.
-- 3144: clauses after `default`.
local function after(kind)
	repeat
		if kind == "x" then
			return 1
		end
		local _case
		if kind == "y" then
			_case = 1
		end
		if not _case then
			return 2
		end
		if _case == 1 then
			return 3
		end
	until true
end
local function between(n)
	local seen = ""
	local _exp = n
	repeat
		local _fallthrough = false
		if _exp == 1 then
			seen ..= "1"
			_fallthrough = true
		end
		local _case
		if not _fallthrough then
			local _caseValue = num()
			if _exp == _caseValue then
				_case = 1
			end
			if not _case and _exp == 3 then
				_case = 2
			end
		end
		if not _case then
			seen ..= "d"
			_fallthrough = true
		end
		if _fallthrough or _case == 1 then
			seen ..= "n"
			break
		end
		if _case == 2 then
			seen ..= "3"
		end
	until true
	return seen
end
local function first(n)
	repeat
		local _fallthrough = false
		local _case
		if n == 1 then
			_case = 1
		end
		if not _case then
			print("d")
			_fallthrough = true
		end
		if _fallthrough or _case == 1 then
			print("one")
		end
	until true
end
-- 3145: a closure that reads what a later clause declares.
local function closure(n)
	local get
	repeat
		local _fallthrough = false
		if n == 1 then
			get = function()
				return later .. tostring(1)
			end
			_fallthrough = true
		end
		local later
		if _fallthrough or n == 2 then
			later = "l"
			return if get then get() else later
		end
		if n == 3 then
			run(function()
				return print(other)
			end)
			_fallthrough = true
		end
		local other
		if _fallthrough or n == 4 then
			other = 1
			other += 1
		end
	until true
	return ""
end
-- 3146: functions, classes and enums a clause declares.
local function declares(n)
	repeat
		local _fallthrough = false
		if n == 1 then
			local function make()
				return "made"
			end
			local Held
			do
				Held = setmetatable({}, {
					__tostring = function()
						return "Held"
					end,
				})
				Held.__index = Held
				function Held.new(...)
					local self = setmetatable({}, Held)
					return self:constructor(...) or self
				end
				function Held:constructor()
					self.value = 1
				end
			end
			local Kind
			do
				local _inverse = {}
				Kind = setmetatable({}, {
					__index = _inverse,
				})
				Kind.A = 0
				_inverse[0] = "A"
				Kind.B = 1
				_inverse[1] = "B"
			end
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			print(make(), Held.new().value, Kind.B)
			return make()
		end
		if n == 3 then
			local wait = TS.async(function()
				return 1
			end)
			local function count()
				return TS.generator(function()
					coroutine.yield(1)
				end)
			end
			_fallthrough = true
		end
		if _fallthrough or n == 4 then
			print(wait, count)
		end
	until true
	return ""
end
local function before(n)
	repeat
		if n == 1 then
			return hoisted()
		end
		if n == 2 then
			local function hoisted()
				return 1
			end
		end
	until true
	return 0
end
-- 3147: a clause that declares the name of what is switched over.
local function shadow(value, count)
	local key = value
	repeat
		local _fallthrough = false
		local key
		if key == "a" then
			key = "inner"
			_fallthrough = true
		end
		if _fallthrough or key == "b" then
			return key
		end
	until true
	local _exp = count
	repeat
		local count
		if _exp == 1 then
			count = 5
			print(count)
			break
		end
		if _exp == 2 then
			print(count)
		end
	until true
	return ""
end
-- 3149, 3153: a name read by a closure of its own clause before it is declared.
local function forward(n)
	local it = 1
	repeat
		local _fallthrough = false
		if n == 0 then
			local it
			local read = function()
				return it
			end
			it = 10
			print(read())
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			it = 20
		end
	until true
	return it
end
local function forwardAlone(n)
	repeat
		if n == 0 then
			local it
			local read = function()
				return it
			end
			it = 10
			it += 1
			return read()
		end
		local that
		local again = function()
			return that
		end
		that = 1
		return again()
	until true
end
-- 2899, 3125: `continue` in a `switch` in a loop.
local function goes_on(list)
	for _, n in list do
		repeat
			if n == 0 then
				continue
			end
			if n == 1 then
				if num() > 1 then
					continue
				end
				break
			end
			local _exp = num()
			repeat
				if _exp == 5 then
					continue
				end
			until true
			print(n)
		until true
		print("after")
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
			repeat
				if i == 1 then
					i += 1
					continue
				end
			until true
			print(i)
			_i = i
		end
	end
	local left = 3
	while left > 0 do
		left -= 1
		repeat
			if left == 1 then
				continue
			end
		until true
		print(left)
	end
	repeat
		do
			left += 1
			repeat
				if left == 1 then
					continue
				end
			until true
		end
	until not (left < 3)
	for _, n in list do
		TS.try(function()
			repeat
				if n == 1 then
					continue
				end
				if n == 2 then
					break
				end
			until true
			print(n)
		end, function() end)
	end
end
-- 2900: what is switched over is worked out once.
local function once()
	local held = 1
	local function raise()
		held += 1
		return 0
	end
	local _exp = held
	repeat
		local _caseValue = raise()
		if _exp == _caseValue then
			break
		end
		if _exp == 2 then
			print("twice")
		end
	until true
end
-- 2052 and 2920: a default that is fallen into, and enums as clauses.
local Mood
do
	local _inverse = {}
	Mood = setmetatable({}, {
		__index = _inverse,
	})
	Mood.Calm = 0
	_inverse[0] = "Calm"
	Mood.Loud = 5
	_inverse[5] = "Loud"
end
local function moods(mood)
	local y = 1
	local _exp = mood
	repeat
		local y
		if _exp == Mood.Calm then
			y = 2
		end
		y = 3
	until true
	local _exp_1 = mood
	repeat
		if _exp_1 == Mood.Loud then
			print("loud")
		end
	until true
	return y
end
return {
	after = after,
	between = between,
	first = first,
	closure = closure,
	declares = declares,
	before = before,
	shadow = shadow,
	forward = forward,
	forwardAlone = forwardAlone,
	goes_on = goes_on,
	once = once,
	moods = moods,
}
