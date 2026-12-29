-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local effect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "framework", "effect")
-- Typed programs: what `yield*` runs, what `return` gives, and where a failure ends them. `node packages/library/run.mjs` runs what becomes of it.
local NoCoins
do
	local super = effect.TaggedError("NoCoins")
	NoCoins = setmetatable({}, {
		__tostring = function()
			return "NoCoins"
		end,
		__index = super,
	})
	NoCoins.__index = NoCoins
	function NoCoins.new(...)
		local self = setmetatable({}, NoCoins)
		return self:constructor(...) or self
	end
	function NoCoins:constructor(...)
		super.constructor(self, ...)
	end
end
local Closed
do
	local super = effect.TaggedError("Closed")
	Closed = setmetatable({}, {
		__tostring = function()
			return "Closed"
		end,
		__index = super,
	})
	Closed.__index = Closed
	function Closed.new(...)
		local self = setmetatable({}, Closed)
		return self:constructor(...) or self
	end
	function Closed:constructor(...)
		super.constructor(self, ...)
	end
end
local said = {}
local say = function(text)
	table.insert(said, text)
	return #said
end
-- What was said since the last time.
local heard = function()
	local all = table.concat(said, ", ")
	table.clear(said)
	return all
end
local PRICE = 50
-- Only run by other programs: a plain function
local pay = function(coins)
	if coins < PRICE then
		return NoCoins.new({
			missing = PRICE - coins,
		})
	end
	say(`paid of {coins}`)
	return nil, coins - PRICE
end
-- In the middle of expressions: what stands before is worked out before
local function _mixed(coins)
	local left = coins
	local _failure, _value = pay(left)
	if _failure then
		return _failure
	end
	local _exp = left + _value
	left -= PRICE
	local _failure_1, _value_1 = pay(left)
	if _failure_1 then
		return _failure_1
	end
	local total = _exp + left + _value_1
	local _result
	if left > 1000 then
		local _failure_2, _value_2 = pay(left)
		if _failure_2 then
			return _failure_2
		end
		_result = _value_2
	else
		_result = -1
	end
	local none = _result
	local _condition = left > 1000
	if _condition then
		local _failure_2, _value_2 = pay(left)
		if _failure_2 then
			return _failure_2
		end
		_condition = _value_2 > 0
	end
	local some = _condition
	return nil, `{total} {none} {some}`
end
local mixed = function(_arg)
	return {
		run = function()
			return _mixed(_arg)
		end,
	}
end
-- Taken as a value, and run directly as well
local function _twice(text)
	say(text)
	return nil, say(text)
end
local twice = function(_arg)
	return {
		run = function()
			return _twice(_arg)
		end,
	}
end
local makers = { twice }
effect.run(function()
	local later = makers[1]("later")
	say("first")
	local _failure, count = _twice("now")
	if _failure then
		return _failure
	end
	local _failure_1, _value = effect.perform(later)
	if _failure_1 then
		return _failure_1
	end
	local _failure_2, _value_1 = effect.perform(later)
	if _failure_2 then
		return _failure_2
	end
	local again = _value + _value_1
	say(`{count} {again}`)
end)
assert(heard() == "first, now, now, later, later, later, later, 3 12")
-- Only a value, and each run has its own parameters
local _object = {}
local _left = "from"
local function _run(at, step)
	if step == nil then
		step = 2
	end
	at += step
	say(`at {at}`)
end
_object[_left] = function(_arg, _arg_1)
	return {
		run = function()
			return _run(_arg, _arg_1)
		end,
	}
end
local count = _object
local counting = count.from(1)
effect.run(function()
	return effect.perform(counting)
end)
effect.run(function()
	return effect.perform(counting)
end)
assert(heard() == "at 3, at 3")
-- Any number of values
local _object_1 = {}
local _left_1 = "of"
local function _run_1(...)
	local words = { ... }
	say(table.concat(words, "+"))
end
_object_1[_left_1] = effect.fn(_run_1)
local all = _object_1
local _program = all.of("a", "b", "c")
effect.run(function()
	return effect.perform(_program)
end)
assert(heard() == "a+b+c")
-- A failure ends the program, and the ones that run it, where it happens
local steps = function(coins, isOpen)
	for at = 1, 5 do
		say(`step {at}`)
		if not isOpen and at == 2 then
			do
				return Closed.new()
			end
		end
		local _failure, _value = pay(coins)
		if _failure then
			return _failure
		end
		coins = _value
	end
	return nil, "never"
end
local outer = function(coins, isOpen)
	return {
		run = function()
			local _failure, last = steps(coins, isOpen)
			if _failure then
				return _failure
			end
			say(last)
		end,
	}
end
-- Nothing answers a failure yet, so this runs a program as the Luau of other programs does.
local ran = function(program)
	local failure, value = program.run()
	return if failure then `{failure._tag} {failure.missing}` else `gave {value}`
end
assert(ran(outer(120, true)) == "NoCoins 30")
assert(heard() == "step 1, paid of 120, step 2, paid of 70, step 3")
assert(ran(outer(120, false)) == "Closed nil")
assert(heard() == "step 1, paid of 120, step 2")
assert(ran(outer(300, true)) == "gave nil")
assert(heard() == "step 1, paid of 300, step 2, paid of 250, step 3, paid of 200, step 4, paid of 150, step 5, paid of 100, never")
assert(ran({
	run = function()
		local _failure, _value = _mixed(120)
		if _failure then
			return _failure
		end
		say(_value)
	end,
}) == "gave nil")
assert(heard() == "paid of 120, paid of 70, 280 -1 false")
assert(ran(mixed(60)) == "NoCoins 40")
assert(heard() == "paid of 60")
-- What a `function*` gives may be written, as it will be on the body of a service
local told = function(coins)
	return {
		run = function()
			local _failure, _value = pay(coins)
			if _failure then
				return _failure
			end
			return nil, `left {_value}`
		end,
	}
end
assert(ran(told(80)) == "gave left 30")
assert(ran(told(10)) == "NoCoins 40")
assert(heard() == "paid of 80")
-- In a `try`: what a program returns gets out, with its value. A failure is no error: it passes a `catch` by, and runs a `finally`
local guarded = function(coins, how)
	return {
		run = function()
			local _success, _left_2, _value = pcall(function()
				if how == "throw" then
					error("broke")
				end
				if how == "value" then
					return true, table.pack(nil, coins)
				end
				if how == "of another" then
					return true, table.pack(pay(coins))
				end
				local _failure, left = pay(coins)
				if _failure then
					return true, table.pack(_failure)
				end
				say(`left {left}`)
			end)
			if not _success then
				say("caught")
				return pay(coins)
			elseif _left_2 then
				return unpack(_value, 1, _value.n)
			end
			return nil, "end"
		end,
	}
end
local cleaned = function(coins, how)
	return {
		run = function()
			local _success, _left_2, _value = pcall(function()
				local _success_1, _left_3, _value_1 = pcall(function()
					if how == "value" then
						return true, table.pack(nil, coins)
					end
					local _failure, _value_2 = pay(coins)
					if _failure then
						return true, table.pack(_failure)
					end
					say(`left {_value_2}`)
				end)
				say("inner")
				if not _success_1 then
					error(_left_3, 0)
				elseif _left_3 then
					return true, _value_1
				end
			end)
			if not _success then
				_success, _left_2, _value = pcall(function()
					local _failure = pay(coins)
					if _failure then
						return true, table.pack(_failure)
					end
				end)
			end
			say("outer")
			if not _success then
				error(_left_2, 0)
			elseif _left_2 then
				return unpack(_value, 1, _value.n)
			end
			return nil, "end"
		end,
	}
end
-- One `break` and a failure in the same `try`
local function _run_2(coins)
	for at = 1, 3 do
		local _success, _left_2, _value = pcall(function()
			if at == 3 then
				return "break"
			end
			local _failure, _value_1 = pay(coins)
			if _failure then
				return "return", table.pack(_failure)
			end
			coins = _value_1
		end)
		say(`at {at}`)
		if not _success then
			error(_left_2, 0)
		elseif _left_2 == "return" then
			return unpack(_value, 1, _value.n)
		elseif _left_2 then
			break
		end
	end
	return nil, coins
end
local looped = function(_arg)
	return {
		run = function()
			return _run_2(_arg)
		end,
	}
end
assert(ran(guarded(80, "value")) == "gave 80")
assert(ran(guarded(80, "of another")) == "gave 30")
assert(ran(guarded(10, "of another")) == "NoCoins 40")
assert(ran(guarded(80, "on")) == "gave end")
assert(ran(guarded(10, "on")) == "NoCoins 40")
assert(ran(guarded(80, "throw")) == "gave 30")
assert(ran(guarded(10, "throw")) == "NoCoins 40")
assert(heard() == "paid of 80, paid of 80, left 30, caught, paid of 80, caught")
assert(ran(cleaned(80, "value")) == "gave 80")
assert(ran(cleaned(80, "on")) == "gave end")
assert(ran(cleaned(10, "on")) == "NoCoins 40")
assert(heard() == "inner, outer, paid of 80, left 30, inner, outer, inner, outer")
assert(ran(looped(200)) == "gave 100")
assert(heard() == "paid of 200, at 1, paid of 150, at 2, at 3")
assert(ran(looped(60)) == "NoCoins 40")
assert(heard() == "paid of 60, at 1, at 2")
-- In a loop over an iterator that has a `return`: the same gets out, and the iterator is closed
local Turns
do
	Turns = setmetatable({}, {
		__tostring = function()
			return "Turns"
		end,
	})
	Turns.__index = Turns
	function Turns.new(...)
		local self = setmetatable({}, Turns)
		return self:constructor(...) or self
	end
	function Turns:constructor()
		self.at = 0
	end
	function Turns:next()
		self.at += 1
		return if self.at > 3 then {
			done = true,
			value = nil,
		} else {
			done = false,
			value = self.at,
		}
	end
	Turns["return"] = function(self)
		say("closed")
		return {
			done = true,
			value = nil,
		}
	end
	Turns["@@iterator"] = function(self)
		return self
	end
end
local function _run_3(coins, how)
	do
		local _iterable = Turns.new()
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _inside = false
		local _success, _exit, _value = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local at = _result.value
				if how == "value" then
					return "return", table.pack(nil, `value {at}`)
				end
				if how == "of another" then
					local _failure, _value_1 = pay(coins)
					if _failure then
						return "return", table.pack(_failure)
					end
					return "return", table.pack(nil, `left {_value_1}`)
				end
				if how == "directly" then
					return "return", table.pack(pay(coins))
				end
				if how == "break" then
					break
				end
				local _failure, _value_1 = pay(coins)
				if _failure then
					return "return", table.pack(_failure)
				end
				coins = _value_1
			end
			return true
		end)
		if not _success then
			if _inside then
				pcall(_iterator["return"], _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_iterator["return"](_iterator)
			if _exit == "return" then
				return unpack(_value, 1, _value.n)
			end
		end
	end
	return nil, `end {coins}`
end
local turned = function(_arg, _arg_1)
	return {
		run = function()
			return _run_3(_arg, _arg_1)
		end,
	}
end
assert(ran(turned(80, "value")) == "gave value 1")
assert(ran(turned(80, "of another")) == "gave left 30")
assert(ran(turned(80, "directly")) == "gave 30")
assert(ran(turned(80, "break")) == "gave end 80")
assert(ran(turned(200, "on")) == "gave end 50")
assert(ran(turned(60, "on")) == "NoCoins 40")
assert(heard() == "closed, paid of 80, closed, paid of 80, closed, closed, paid of 200, paid of 150, paid of 100, paid of 60, closed")
-- What a variable holds shows when it runs: TypeScript goes by what it was given last, also after a function gave it something else
local changed = function(isSpoiled)
	return {
		run = function()
			local held = {
				run = function()
					return pay(80)
				end,
			}
			local spoil = function()
				if isSpoiled then
					held = NoCoins.new({
						missing = 1,
					})
				end
			end
			spoil()
			return effect.perform(held)
		end,
	}
end
local mended = function(isMended)
	return {
		run = function()
			local held = NoCoins.new({
				missing = 2,
			})
			local mend = function()
				if isMended then
					held = {
						run = function()
							return pay(90)
						end,
					}
				end
			end
			mend()
			return effect.perform(held)
		end,
	}
end
assert(ran(changed(false)) == "gave 30")
assert(ran(changed(true)) == "NoCoins 1")
assert(ran(mended(true)) == "gave 40")
assert(ran(mended(false)) == "NoCoins 2")
assert(heard() == "paid of 80, paid of 90")
-- A program in a program, and one that gives nothing
effect.run(function()
	local _failure, inner = (function()
		return (function()
			say("in")
			return nil, 7
		end)()
	end)()
	if _failure then
		return _failure
	end
	local _failure_1, nothing = (function() end)()
	if _failure_1 then
		return _failure_1
	end
	if nothing == nil then
		say(`{inner}`)
	end
end)
assert(heard() == "in, 7")
return nil
