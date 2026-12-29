-- The core of states, effects and scopes. First the hard cases one by one, then random programs whose rules are checked after every step
-- against a plain copy that knows nothing of following. `ends.help.luau` has more random scopes, with a model of when each has to end.

local fs = require("@lune/fs")
local luau = require("@lune/luau")
local newClock = require("./clock.help")
local playEnds = require("./ends.help")

type Core = { [string]: any }

local PET = { k = "list" }
local SHAPE = { k = "object", f = { stats = { k = "object", f = {} }, pets = PET } }

local function isSame(a, b)
	return a == b or (a ~= a and b ~= b)
end

local function copy(value)
	if type(value) ~= "table" then
		return value
	end
	local all = {}
	for key, one in value do
		all[key] = copy(one)
	end
	return all
end

-- Runs `f` in a scope beside all others, ends it, and gives what `f` gave.
local function inScope(core: Core, f)
	local result
	local stop = core.scope(function()
		result = f()
	end, "test", true)
	stop()
	return result
end

local function newSave(core: Core)
	return core.object({ coins = 100, pets = { { id = 1, name = "Rex" } }, stats = { level = 1, xp = 0 } }, SHAPE)
end

-- The error of `f`, without its place.
local function errorOf(f): string
	local ok, err = pcall(f)
	assert(not ok, "no error")
	return (string.gsub(tostring(err), "^.-:%d+: ", ""))
end

local function cases(core: Core, task)
	local reports = {}
	core.report = function(err)
		table.insert(reports, (string.gsub(tostring(err), "^.-:%d+: ", "")))
	end
	local function said(): string
		local text = table.concat(reports, " | ")
		table.clear(reports)
		return text
	end
	local function expect(got, want)
		assert(got == want, `{got}, not {want}`)
	end

	-- Nothing is begun where nobody would end it.
	expect(errorOf(function()
		core.effect(function() end)
	end), "an effect belongs to nothing here: nobody would ever end it")
	expect(errorOf(function()
		core.cleanup(function() end)
	end), "a cleanup belongs to nothing here: nobody would ever end it")

	inScope(core, function()
		-- What cannot wait, and what changes nothing.
		core.effect(function()
			coroutine.yield()
		end)
		assert(string.find(said(), "an effect or a derived value cannot wait", 1, true))
		expect(errorOf(function()
			core.value(core.derived(function()
				coroutine.yield()
			end))
		end), "an effect or a derived value cannot wait")
		local one = core.state(1)
		assert(string.find(errorOf(function()
			core.value(core.derived(function()
				core.set(one, 2)
			end))
		end), "a derived value changes nothing", 1, true))
		assert(string.find(errorOf(function()
			core.value(core.derived(function()
				core.effect(function() end)
			end))
		end), "an effect inside a derived value: it only works a value out", 1, true))
		local round
		round = core.derived(function()
			return core.value(round) + 1
		end, "round")
		assert(string.find(errorOf(function()
			core.value(round)
		end), "the derived value of round needs itself", 1, true))

		-- Effects that set what they read.
		local save = newSave(core)
		core.effect(function()
			if save.coins > 90 then
				save.coins -= 1
			end
		end)
		expect(save.coins, 90)
		save = newSave(core)
		core.effect(function()
			save.stats.xp = save.coins + 1
		end, "a")
		local stop = core.effect(function()
			save.coins = save.stats.xp
		end, "b")
		expect(said(), "effects that never come to rest, stopped after 100 runs: a, b")
		stop()

		-- One effect that fails leaves the others alone, and works again later.
		save = newSave(core)
		local seen = {}
		for i = 1, 3 do
			core.effect(function()
				local coins = save.coins
				if i == 2 and coins == 5 then
					error("boom", 0)
				end
				seen[i] = coins
			end, "effect " .. i)
		end
		save.coins = 5
		expect(table.concat(seen, " "), "5 100 5")
		expect(said(), "effect 2: boom")
		save.coins = 6
		expect(table.concat(seen, " "), "6 6 6")

		-- Several properties in one effect: the one that fails does not stop the others.
		local texts, bad = {}, core.state(false)
		core.group(3, function(only)
			for i = 1, 3 do
				if not only or only == i then
					if i == 2 and core.value(bad) then
						error("no text", 0)
					end
					texts[i] = tostring(core.value(bad)) .. i
				end
			end
		end, "card")
		core.set(bad, true)
		expect(table.concat(texts, " "), "true1 false2 true3")
		expect(said(), "card, 2: no text")

		-- Both are told of one change once, whatever way it came.
		local n, sums = core.state(1), {}
		local twice = core.derived(function()
			return core.value(n) * 2
		end)
		core.effect(function()
			table.insert(sums, core.value(n) + core.value(twice))
		end)
		core.batch(function()
			core.set(n, 2)
			core.set(n, 3)
		end)
		expect(table.concat(sums, " "), "3 9")

		-- An object in an object keeps its place, and only what is other is told.
		save = newSave(core)
		local runs = 0
		core.effect(function()
			local _ = save.stats.level
			runs += 1
		end)
		local stats = save.stats
		save.stats = { level = 1, xp = 9 }
		expect(runs, 1)
		save.stats = { level = 7, xp = 9 }
		expect(runs, 2)
		assert(stats == save.stats and stats.level == 7)
		assert(string.find(errorOf(function()
			save.stats = 1
		end), "stats is not an object", 1, true))

		-- What lies in a state is frozen, also an entry that somebody still holds.
		local pet = { id = 2, name = "Mia" }
		local pets = table.clone(save.pets)
		table.insert(pets, pet)
		save.pets = pets
		assert(not pcall(table.insert, save.pets, 1) and not pcall(function()
			pet.name = "x"
		end))
		assert(tostring(save):match("^state { coins = 100, pets = table: %S+, stats = state { level = 7, xp = 9 } }$"), tostring(save))
		local fields = 0
		for _ in save do
			fields += 1
		end
		expect(fields, 3)

		-- One that can only be read.
		local asked = {}
		local view = core.object({ coins = 1, stats = { level = 1 } }, SHAPE, function(key, value)
			table.insert(asked, `{key}={value}`)
		end)
		view.coins = 2
		view.stats.level = 3
		expect(`{view.coins} {view.stats.level} {table.concat(asked, " ")}`, "1 1 coins=2 level=3")
		local seen = {}
		core.effect(function()
			table.insert(seen, `{view.coins}{view.stats.level}`)
		end)
		core.receive(view, "coins", 2)
		core.receive(view.stats, "level", 3)
		core.receive(view, "stats", { level = 4 })
		core.receive(view, "coins", 2)
		expect(`{table.concat(seen, " ")} {#asked}`, "11 21 23 24 2")

		-- Nothing follows inside `untracked`, or in another coroutine.
		runs = 0
		core.effect(function()
			runs += 1
			core.untracked(function()
				return save.coins
			end)
			coroutine.resume(coroutine.create(function()
				return save.coins
			end))
		end)
		save.coins = 1
		expect(runs, 1)

		-- What an effect begins ends before it runs again, and a piece that ends while it is made shows nothing.
		local open, log = core.state(1), {}
		core.effect(function()
			local now = core.value(open)
			core.cleanup(function()
				table.insert(log, "end " .. now)
			end)
			local scope, shown = core.piece(core.current(), function(a, b)
				core.cleanup(function()
					table.insert(log, "piece " .. now)
				end)
				return a + b
			end, now, nil, 10)
			table.insert(log, `{shown} {core.hasEnded(scope)}`)
		end)
		core.set(open, 2)
		expect(table.concat(log, ", "), "11 false, piece 1, end 1, 12 false")
		expect(select("#", core.compare({}, {})), 2)
	end)

	-- The last begun ends first, and one that fails does not stop the others.
	local order = {}
	local function ends(name)
		core.cleanup(function()
			table.insert(order, name)
			if name == "fails" then
				error("cleanup failed", 0)
			end
		end)
	end
	inScope(core, function()
		ends("first")
		core.scope(function()
			ends("inner")
		end)
		ends("fails")
		ends("last")
	end)
	expect(table.concat(order, " "), "last fails inner first")
	expect(said(), "cleanup failed")

	-- An error at the start ends the scope and goes on to the caller.
	table.clear(order)
	local _, err = pcall(core.scope, function()
		ends("cleaned")
		error("no", 0)
	end, "a", true)
	expect(`{err} {table.concat(order)}`, "no cleaned")
	local stop, scope

	-- An error after a wait: of the body, which ends the scope, and of what was spawned, which does not.
	table.clear(order)
	stop, scope = core.scope(function()
		ends("body ended")
		task.wait(1)
		error("late body", 0)
	end, "a", true)
	task.pass(1)
	expect(`{said()} {table.concat(order)} {core.hasEnded(scope)}`, "late body body ended true")
	stop, scope = core.scope(function()
		core.spawn(function()
			task.wait(1)
			error("late spawn", 0)
		end)
	end, "a", true)
	task.pass(1)
	expect(`{said()} {core.hasEnded(scope)} {scope.owned and #scope.owned}`, "late spawn false 0")
	stop()

	-- What waits in a scope stops with it: also what an effect in it began, and the coroutine that ends its own scope.
	local count = 0
	local function forever()
		while true do
			count += 1
			task.wait(1)
		end
	end
	stop = core.scope(function()
		core.spawn(forever)
		core.effect(function()
			core.spawn(forever)
		end)
		forever()
	end, "b", true)
	task.pass(1)
	expect(count, 6)
	stop()
	task.pass(5)
	expect(count, 6)
	local own
	own = core.scope(function()
		task.wait(1)
		own()
		count = 0
		forever()
	end, "b", true)
	task.pass(5)
	expect(count, 1)
	expect(errorOf(function()
		core.scope(function()
			core.endNode(core.current())
			core.spawn(forever)
			error("spawned nothing", 0)
		end, "b", true)
	end), "spawned nothing")
	expect(count, 1)

	-- `runIn`, for a listener of Roblox's: it belongs to the scope only until it is through.
	scope = nil
	local got
	stop, scope = core.scope(function() end, "c", true)
	task.spawn(function()
		core.runIn(scope, function(a, b)
			assert(core.current() == scope)
			got = a + b
			forever()
		end, 1, 2)
	end)
	task.spawn(function()
		core.runIn(scope, function()
			error("in a listener", 0)
		end)
		assert(core.current() == nil)
		got += 1
	end)
	expect(`{got} {said()} {#scope.owned}`, "4 in a listener 1")
	count = 0
	stop()
	task.pass(3)
	expect(count, 0)
	core.runIn(scope, forever)
	expect(count, 0)
	-- What a plain function begins there would pile up from call to call.
	stop, scope = core.scope(function() end, "listener", true)
	scope.isListener = true
	core.runIn(scope, function()
		core.cleanup(forever)
	end)
	assert(string.find(said(), "a cleanup belongs to nothing here: a plain function", 1, true))
	core.runIn(scope, function()
		core.spawn(forever)
		core.scopeIn(core.current(), nil, function() end, "of the event")
	end)
	expect(`{said()} {#scope.owned}`, " 2")
	stop()

	-- An end waits for its cleanups, the last begun first, one after the other. Scopes next to each other end side by side.
	table.clear(order)
	local function slow(name, seconds)
		core.cleanup(function()
			table.insert(order, name)
			task.wait(seconds)
			table.insert(order, name .. " done")
		end)
	end
	local function slowScope()
		return core.scope(function()
			ends("close")
			core.scope(function()
				slow("a", 2)
			end)
			core.scope(function()
				slow("b", 1)
			end)
			slow("flush", 1)
		end, "d", true)
	end
	stop, scope = slowScope()
	local ending = stop()
	expect(table.concat(order, ", "), "flush")
	assert(not core.done(ending) and ending == stop() and core.hasEnded(scope))
	local hasWaited = false
	task.spawn(function()
		core.waitFor(ending)
		hasWaited = true
	end)
	task.pass(1)
	expect(table.concat(order, ", "), "flush, flush done, b, a")
	task.pass(1)
	expect(table.concat(order, ", "), "flush, flush done, b, a, b done")
	assert(not hasWaited)
	task.pass(1)
	expect(table.concat(order, ", "), "flush, flush done, b, a, b done, a done, close")
	assert(hasWaited and core.done(ending) and core.done(nil) and stop() == nil)
	core.waitFor(ending)
	core.waitFor(nil)

	-- Five seconds for all of it. Then the rest begins at once, and who still works is named.
	table.clear(order)
	stop = core.scope(function()
		ends("close")
		core.scope(function()
			ends("inner close")
			slow("never", 100)
		end, "inner")
		slow("slow", 3)
	end, "outer", true)
	ending, hasWaited = stop(), false
	task.spawn(function()
		core.waitFor(ending)
		hasWaited = true
	end)
	task.pass(4.9)
	expect(table.concat(order, ", "), "slow, slow done, never")
	assert(not hasWaited)
	task.pass(0.1)
	expect(table.concat(order, ", "), "slow, slow done, never, close, inner close")
	expect(said(), "inner should have ended 5 seconds ago, and still works")
	assert(hasWaited and not core.done(ending))
	task.pass(100)
	assert(core.done(ending))

	-- A cleanup that ends something else does not wait for it, and that has its own five seconds.
	local other = core.scope(function()
		slow("other", 100)
	end, "other", true)
	stop = core.scope(function()
		core.cleanup(function()
			other()
		end)
	end, "e", true)
	expect(stop(), nil)
	task.pass(5)
	expect(said(), "other should have ended 5 seconds ago, and still works")

	-- A coroutine with a `stop` of its own is not cancelled: its end waits until it is through.
	table.clear(order)
	local function program(name, seconds)
		local thread = coroutine.running()
		core.onStop(function()
			task.spawn(thread, "stopped")
		end)
		table.insert(order, `{name} {coroutine.yield()}`)
		task.wait(seconds)
		table.insert(order, name .. " done")
	end
	stop = core.scope(function()
		ends("first")
		core.spawn(program, "spawned", 0)
		ends("last")
		program("body", 1)
	end, "f", true)
	ending = stop()
	expect(table.concat(order, ", "), "body stopped")
	task.pass(1)
	expect(table.concat(order, ", "), "body stopped, body done, last, spawned stopped, spawned done, first")
	assert(core.done(ending))
	local isStopped = false
	pcall(core.scope, function()
		own = core.current()
		core.endNode(own)
		core.onStop(function()
			isStopped = true
		end)
	end, "f", true)
	assert(isStopped)

	-- It is named too when it takes too long.
	stop = core.scope(function()
		core.spawn(program, "long", 20)
	end, "shop", true)
	stop()
	task.pass(5)
	expect(said(), "shop should have ended 5 seconds ago, and still works")
	-- What still works in a scope inside is named once, with that scope.
	stop = core.scope(function()
		core.scope(function()
			core.spawn(program, "long", 6)
		end, "till")
		core.scope(function()
			core.spawn(program, "long", 5)
		end, "door")
	end, "shop", true)
	stop()
	task.pass(5)
	expect(said(), "till should have ended 5 seconds ago, and still works")
	task.pass(20)
	expect(said(), "")

	-- The cleanups of an effect never wait for each other: not when it runs again, and not at its end.
	table.clear(order)
	local again = core.state(1)
	stop = core.scope(function()
		core.effect(function()
			core.value(again)
			slow("one", 1)
			slow("two", 1)
		end)
	end, "h", true)
	core.set(again, 2)
	expect(table.concat(order, ", "), "two, one")
	task.pass(1)
	table.clear(order)
	stop()
	expect(table.concat(order, ", "), "two, one")
	task.pass(1)

	-- A scope lets go of what has ended in it.
	stop, scope = core.scope(function()
		for _ = 1, 1000 do
			core.endNode(core.scopeIn(core.current(), nil, function() end, "short"))
		end
	end, "i", true)
	assert(#scope.owned < 30, #scope.owned)
	stop()

	-- What two lists have in common is counted once.
	local pet = {}
	expect(table.concat({ core.compare({ pet, pet }, { pet }) }, " "), "1 0")
	expect(table.concat({ core.compare({ pet, pet, {}, pet }, { pet, pet, pet }) }, " "), "2 1")

	-- What nobody follows is worked out once for each change, however many ways lead to it.
	local sum, runs = again, 0
	for _ = 1, 40 do
		local before = sum
		sum = core.derived(function()
			runs += 1
			return (core.value(before) + core.value(before)) % 1000
		end)
	end
	core.value(sum)
	core.set(again, 3)
	core.value(sum)
	expect(runs, 80)

	-- A cleanup that comes too late runs at once.
	table.clear(order)
	expect(errorOf(function()
		core.scope(function()
			core.endNode(core.current())
			ends("late")
		end, "g", true)
	end), "a cleanup in a scope that has ended")
	expect(table.concat(order), "late")
	expect(said(), "")
end

---- Random programs.

-- A generator that gives the same on every machine.
local function newRandom(seed: number)
	local at = seed
	return function(most: number): number
		at = (at * 1103515245 + 12345) % 2147483648
		return math.floor(at / 65536) % most + 1
	end
end

-- States, derived values, and effects in effects: some fail, some set what others read.
local function playStates(core: Core, seed: number)
	local random = newRandom(seed * 7919 + 13)
	local step = 0
	local function rule(name, isRight, detail)
		assert(isRight, `states, seed {seed}, step {step}: {name}: {detail}`)
	end
	local reported, expected = 0, 0
	core.report = function(err)
		reported += 1
		rule("only the errors on purpose", string.find(tostring(err), "on purpose", 1, true), err)
	end
	local ids = 0
	local function pet()
		ids += 1
		return { id = ids, level = random(3) }
	end
	local COUNT = 2
	local truth, live = {}, {}
	for i = 1, COUNT do
		local value = { a = random(4), b = if random(2) == 1 then random(3) else nil, on = random(2) == 1, t1 = 0, t2 = 0, stats = { level = random(3), xp = random(3) }, pets = { pet(), pet(), pet() } }
		truth[i], live[i] = copy(value), core.object(value, SHAPE)
	end
	local num, numTruth = core.state(1), 1

	-- How a program reads, through the metatable or as the compiler writes it, and how the copy does. What is read is noted.
	local log
	local function note(what, value)
		if log and log[what] == nil then
			log[what] = if value == nil then "nil" else value
		end
		return value
	end
	local get = {
		field = function(i, key)
			return note(`{i} {key}`, if random(2) == 1 then live[i][key] else core.get(live[i], key))
		end,
		deep = function(i, key)
			return note(`{i} stats {key}`, live[i].stats[key])
		end,
		num = function()
			return note("num", core.value(num))
		end,
		pets = function(i)
			return note(`{i} pets`, live[i].pets)
		end,
	}
	local real = {
		field = function(i, key)
			return truth[i][key]
		end,
		deep = function(i, key)
			return truth[i].stats[key]
		end,
		num = function()
			return numTruth
		end,
		pets = function(i)
			return truth[i].pets
		end,
	}
	-- What a note was made of, now.
	local deriveds = {}
	local function now(what)
		local i, first, second = string.match(what, "^(%d) (%w+) ?(%w*)$")
		return core.untracked(function()
			local value
			if what == "num" then
				value = core.value(num)
			elseif not i then
				value = core.value(deriveds[tonumber(string.match(what, "%d"))].node)
			elseif second ~= "" then
				value = live[tonumber(i)].stats[second]
			else
				value = live[tonumber(i)][first]
			end
			return if value == nil then "nil" else value
		end)
	end

	-- An expression: a function of how it reads, and whether it hangs on what effects set.
	local FIELDS = { "a", "b", "a", "b", "on" }
	local function expression(level, layer)
		local kind, i = random(if level <= 0 then 5 else 9), random(COUNT)
		if kind == 1 then
			local key = FIELDS[random(5)]
			return function(from)
				return from.field(i, key)
			end, false
		elseif kind == 2 then
			local key = if random(2) == 1 then "level" else "xp"
			return function(from)
				return from.deep(i, key)
			end, false
		elseif kind == 3 then
			return function(from)
				return from.num()
			end, false
		elseif kind == 4 then
			return function(from)
				local sum = 0
				for _, one in from.pets(i) do
					sum = sum * 7 + one.level + one.id
				end
				return sum
			end, false
		elseif kind == 5 then
			if layer > 0 and random(2) == 1 then
				local key = "t" .. random(layer)
				return function(from)
					return from.field(i, key)
				end, true
			end
			local derived = #deriveds > 0 and deriveds[random(#deriveds)]
			return function(from)
				if not derived then
					return from.field(i, "a")
				end
				return if from == real then derived.of(real) else note(derived.name, core.value(derived.node))
			end, false
		end
		local x, hangsX = expression(level - 1, layer)
		local y, hangsY = expression(level - 1, layer)
		if kind <= 7 then
			local z, hangsZ = expression(level - 1, layer)
			return function(from)
				local value = x(from)
				return if value and value ~= 1 then y(from) else z(from)
			end, hangsX or hangsY or hangsZ
		elseif kind == 8 then
			return function(from)
				return (tonumber(x(from)) or 0) + (tonumber(y(from)) or 0) * 3
			end, hangsX or hangsY
		end
		return function(from)
			return (tonumber(x(from)) or 0) % 2 == 0
		end, hangsX
	end
	for i = 1, 4 do
		local derived = { of = expression(2, 0), runs = 0, name = "derived " .. i }
		derived.node = core.derived(function()
			derived.runs += 1
			return derived.of(get)
		end, derived.name)
		table.insert(deriveds, derived)
	end

	local all, begun, cleaned = {}, 0, 0
	local function effect(level, layer, isWanted)
		local of, hangs = expression(2, layer)
		local sets = level == 3 and layer < 2 and random(4) == 1
		local fails = not sets and random(8) == 1
		local target, key = random(COUNT), "t" .. (layer + 1)
		local e = { runs = 0, isLive = true, of = of, hangs = hangs }
		table.insert(all, e)
		core.effect(function()
			rule("a branch that ended does not run", not isWanted or isWanted(), "")
			local before, outer = e.log, log
			log = {}
			e.runs += 1
			begun += 1
			core.cleanup(function()
				cleaned += 1
				if e.child then
					e.child.isLive = false
				end
				e.child = nil
			end)
			local value = of(get)
			e.log, log = log, outer
			if before and not hangs then
				local hasOther = false
				for what, old in before do
					hasOther = hasOther or not isSame(now(what), old)
				end
				rule("an effect runs only when something it read changed", hasOther, "")
			end
			if not hangs then
				rule("nobody sees half a change", isSame(value, of(real)), `{value} for {of(real)}`)
			end
			e.last = value
			if sets then
				live[target][key] = tonumber(value) or 0
			end
			e.hasFailed = fails and value == 1
			if e.hasFailed then
				expected += 1
				error("on purpose")
			end
			if level > 0 and value and value ~= 1 then
				e.child = effect(level - 1, layer, function()
					return hangs or isSame(of(real), value)
				end)
			end
		end)
		return e
	end

	local function change()
		local i, kind = random(COUNT), random(6)
		if kind == 1 then
			local value = if random(6) == 1 then 0 / 0 else random(4)
			truth[i].a = value
			live[i].a = value
		elseif kind == 2 then
			local value = if random(3) == 1 then nil else random(3)
			truth[i].b = value
			core.put(live[i], "b", value)
		elseif kind == 3 then
			numTruth = random(3)
			core.set(num, numTruth)
		elseif kind == 4 then
			local value = { level = random(3), xp = random(3) }
			truth[i].stats = copy(value)
			live[i].stats = value
		elseif kind == 5 then
			local value = random(3)
			truth[i].stats.level = value
			live[i].stats.level = value
		else
			local list, one, place = table.clone(live[i].pets), pet(), random(4)
			if #list > 0 and random(2) == 1 then
				table.remove(list, math.min(place, #list))
			end
			table.insert(list, math.min(place, #list + 1), one)
			truth[i].pets = copy(list)
			live[i].pets = list
			rule("nobody changes what lies in a state", not pcall(function()
				one.level = 99
			end) and not pcall(table.insert, list, one), "")
		end
	end
	local function check()
		for _, e in all do
			if e.isLive and not e.hasFailed and not e.hangs then
				rule("an effect has seen the last change", isSame(e.last, e.of(real)), `{e.last} for {e.of(real)}`)
			end
		end
		for _, derived in deriveds do
			if random(2) == 1 then
				local value = core.value(derived.node)
				rule("a derived value is right", isSame(value, derived.of(real)), `{value} for {derived.of(real)}`)
			end
		end
	end

	local stop = core.scope(function()
		for _ = 1, 5 do
			effect(3, 0)
		end
		for _ = 1, 3 do
			effect(2, 1)
		end
	end, "states", true)
	check()
	for _ = 1, 40 do
		step += 1
		local runs, worked = {}, {}
		for _, e in all do
			runs[e] = e.runs
		end
		for _, derived in deriveds do
			worked[derived] = derived.runs
		end
		if random(4) == 1 then
			core.batch(function()
				for _ = 1, random(3) do
					change()
				end
			end)
		else
			change()
		end
		for e, before in runs do
			rule("an effect runs once for one change", e.hangs or e.runs - before <= 1, e.runs - before)
		end
		for derived, before in worked do
			rule("a derived value is worked out once", derived.runs - before <= 1, derived.runs - before)
		end
		check()
	end
	rule("each error is reported", reported == expected, `{reported} of {expected}`)
	stop()
	rule("each run is cleaned up once", cleaned == begun, `{cleaned} of {begun}`)
	local left = #num
	for _, derived in deriveds do
		left += #derived.node
	end
	for i = 1, COUNT do
		for _, object in { live[i], live[i].stats } do
			for _, node in core.fieldsOf(object)["<fields>"] or {} do
				left += #node
			end
		end
	end
	rule("nothing stays behind", left == 0, left)
end

-- Scopes with two ends: services that stop while players leave, cleanups that wait, fail, or end something else.
local function playScopes(core: Core, task, seed: number)
	local random = newRandom(seed * 7919 + 13)
	local function rule(name, isRight, detail)
		assert(isRight, `scopes, seed {seed}: {name}: {detail}`)
	end
	local expected, reported = 0, 0
	core.report = function(err, scope)
		reported += 1
		local of = string.match(tostring(err), "on purpose, of (%S+)")
		while scope and scope.parent do
			scope = scope.parent
		end
		rule("an error comes to where the scope was begun", of and scope and scope.name == of, `{err} came to {scope and scope.name}`)
	end
	local waits, cleanups = {}, {}
	local services, players = {}, {}
	local endService, leave
	local function cleanup(about)
		local one = { about = about, begun = 0, isThrough = false }
		table.insert(cleanups, one)
		local kind, n = random(8), random(6)
		core.cleanup(function()
			one.begun += 1
			if kind <= 3 then
				task.wait(n / 10)
			elseif kind == 4 then
				one.isThrough = true
				expected += 1
				error(`on purpose, of {about.service.name}`, 0)
			elseif kind == 5 and n == 1 then
				endService(about.service)
			elseif kind == 5 and n == 2 then
				leave(about.player)
			end
			one.isThrough = true
		end)
	end
	local function body(about, level)
		about.isLive = true
		core.cleanup(function()
			about.isLive = false
		end)
		for _ = 1, random(3) do
			cleanup(about)
		end
		if level == 0 then
			return
		end
		local service, player, kind = about.service, about.player, random(5)
		if kind <= 2 then
			local stop = core.scope(function()
				body({ service = service, player = player }, level - 1)
			end)
			if kind == 2 then
				table.insert(player.stops, stop)
			end
		elseif kind == 3 then
			-- What a service does for a character ends with the character too.
			local here = core.current()
			local function start(character)
				core.scopeIn(here, character, function()
					body({ service = service, player = player, character = character }, 0)
				end, "character")
			end
			player.onCharacter[start] = true
			core.cleanup(function()
				player.onCharacter[start] = nil
			end)
			start(player.character)
		elseif kind == 4 then
			core.effect(function()
				local _ = core.value(player.state)
				cleanup(about)
			end)
		else
			expected += 1
			error(`on purpose, of {service.name}`, 0)
		end
	end
	local function root(name)
		return select(2, core.scope(function() end, name, true))
	end
	local function begin(service, player)
		core.scopeIn(service.scope, player.scope, function(level)
			body({ service = service, player = player }, level)
		end, "player", 2)
	end
	local function newService(i)
		local service = { name = "service" .. i, scope = root("service" .. i), hasEnded = false }
		services[i] = service
		for _, player in players do
			if not player.hasEnded then
				begin(service, player)
			end
		end
	end
	local function newEnd(who)
		local ending = core.endNode(who.scope)
		if not who.hasEnded then
			who.hasEnded = true
			table.insert(waits, { ending = ending, who = who })
		end
	end
	endService, leave = newEnd, newEnd
	local function newCharacter(player)
		player.character = core.scopeIn(player.scope, nil, function() end, "body")
	end
	local function join(i)
		local player = { scope = root("player" .. i), onCharacter = {}, stops = {}, state = core.state(0), hasEnded = false }
		newCharacter(player)
		players[i] = player
		for _, service in table.clone(services) do
			if not service.hasEnded then
				begin(service, player)
			end
		end
	end
	local function pass()
		task.pass(0.1)
		for i = #waits, 1, -1 do
			local wait = waits[i]
			if core.done(wait.ending) then
				table.remove(waits, i)
				for _, one in cleanups do
					if one.about.service == wait.who or one.about.player == wait.who then
						rule("after an end nothing of it goes on", not one.about.isLive, "")
						rule("an end waits for each cleanup", one.begun == 1 and one.isThrough, one.begun)
					end
				end
			end
		end
	end
	for i = 1, 3 do
		newService(i)
	end
	for i = 1, 3 do
		join(i)
	end
	for _ = 1, 60 do
		local kind, i = random(9), random(3)
		local service, player = services[i], players[i]
		if kind <= 2 then
			if service.hasEnded then
				newService(i)
			else
				endService(service)
			end
		elseif kind <= 4 then
			if player.hasEnded then
				join(i)
			else
				leave(player)
			end
		elseif kind == 5 and not player.hasEnded then
			core.endNode(player.character)
			if not player.hasEnded then
				newCharacter(player)
				for start in table.clone(player.onCharacter) do
					start(player.character)
				end
			end
		elseif kind == 6 and #player.stops > 0 then
			player.stops[random(#player.stops)]()
		elseif kind == 7 and not player.hasEnded then
			core.set(player.state, random(3))
		end
		pass()
		for _, one in cleanups do
			local about = one.about
			for _, scope in { about.service.scope, about.player.scope, about.character } do
				rule("what goes on has all its ends ahead", not about.isLive or not (core.hasEnded(scope) and core.done(scope.ending)), "")
			end
		end
		for _, one in players do
			local owned, gone = one.scope.owned or {}, 0
			for _, it in owned do
				if type(it) ~= "function" and it.ended and core.done(it.ending) then
					gone += 1
				end
			end
			rule("a player does not keep what has ended", gone <= math.max(24, #owned / 2 + 1), gone)
		end
	end
	for i = 1, 3 do
		endService(services[i])
		leave(players[i])
	end
	for _ = 1, 80 do
		pass()
	end
	rule("every end comes to its end", #waits == 0, #waits)
	for _, one in cleanups do
		rule("each cleanup ran once", one.begun == 1 and one.isThrough, one.begun)
	end
	rule("each error is reported", reported == expected, `{reported} of {expected}`)
end

return function(_, modules: string)
	local source = fs.readFile(modules .. "/state/init.luau")
	local function newCore(): (Core, any)
		local task = newClock()
		return luau.load(source, { debugName = "state", environment = { task = task }, injectGlobals = true })(), task
	end
	local core, task = newCore()
	cases(core, task)
	for seed = 1, 150 do
		playStates(core, seed)
		playScopes(core, task, seed)
	end
	assert(#task.errors == 0, task.errors[1])
	for seed = 1, 400 do
		-- Its programs count from the start of the clock.
		local other, clock = newCore()
		playEnds(other, clock, seed, seed)
	end
end
