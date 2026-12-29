-- The reactive core: states, values that are worked out of them, effects that run again when what they read has changed, and scopes, which
-- end all that was begun in them. Other modules of the library stand on it. No program imports it, so it has no declarations.
-- A game gets it whole, as its functions share what stands between them. After a change, run `node packages/library/write.mjs`.
--
-- A node is a table with a `value`: a state, a field of a state object, or a derived value, which has a function `fn` too.
--   Its array part has its followers, two places each: the follower, and where in the `deps` of that one this node stands.
-- A follower is an effect or a derived value. It has what it read in `deps`, three places each: the node, the place of the follower there
--   or 0 while it does not follow it, and the value it saw. `stamp` and `cursor` are those of its last run.
--   An effect has a number, `seq`: the smaller one runs first, so an effect runs before those inside it.
-- A scope is a table with `owned`, what ends with it: functions, effects and scopes. An effect is the scope of what is begun in it.
-- A state object is a userdata, so that no function made for tables takes it for an empty table. Its fields are in `FIELDS` of its metatable.

local FIELDS, SHAPE, HOOK = "<fields>", "<shape>", "<hook>" -- names, as Luau finds them faster than a table as a key
local HIDDEN = { [FIELDS] = true, [SHAPE] = true, [HOOK] = true }
local NONE = {} -- stands for `nil` in a list
local MOST_RUNS = 100 -- of one effect after one change
local MOST_SECONDS = 5 -- for an end

local running = coroutine.running
local core = {}

-- `clock` counts the changes, `stamp` the runs, `made` the effects.
local clock, stamp, made = 0, 0, 0
-- Who follows what is read now, and the coroutine in which that holds.
local follower, followerThread = nil, nil
-- The effect or piece that runs now. A scope may wait, so it belongs to its coroutine instead.
local owner = nil
local scopeOf = setmetatable({}, { __mode = "k" })
-- How many `batch` are open, and whether effects run now.
local depth, draining = 0, false
-- The effects that are to run, `waiting` of them, the smallest number last unless `unsorted`.
local queue, waiting, unsorted = {}, 0, false

-- What to do with an error that nobody can catch: `scope` is where it happened, `trace` the way there, if they are known.
-- Others may put their own here.
function core.report(err, _scope, trace: string?)
	warn(if trace then `{err}\n{trace}` else err)
end

-- The session that `start` of `bloodmoon` made on this side, for tools and tests. Nothing here reads or writes it.
core.session = nil

-- For `xpcall`: an error with the way to it, which is lost once its coroutine is dead.
local function caught(err)
	return { err = err, trace = debug.traceback(nil, 2) }
end

local function where(node)
	if node.name then
		return node.name
	end
	local source, line = debug.info(node.fn, "sl")
	return `{string.match(source, "[^/\\.]+$") or source}:{line}`
end

-- Nothing that is called through a metamethod can wait: Luau stops it with an error at that line.
local results = setmetatable({}, {
	__index = function(_, node)
		return (node.fn(node.only))
	end,
})

local function resultOf(node)
	return results[node]
end

local function plainError(err)
	err = tostring(err)
	if string.find(err, "attempt to yield", 1, true) then
		return "an effect or a derived value cannot wait"
	end
	return err
end

local function isSame(a, b)
	return a == b or (a ~= a and b ~= b)
end

---- Who follows what. Both lists only shrink from their end, so they have no holes and `#` is exact.

local function unlink(node, at)
	local n = #node
	if at ~= n - 1 then
		local moved, place = node[n - 1], node[n]
		node[at], node[at + 1] = moved, place
		moved.deps[place + 1] = at
	end
	node[n], node[n - 1] = nil, nil
end

local function link(node, comp, place)
	local n = #node
	if n == 0 and node.fn then
		-- A derived value follows what it read only while somebody follows it.
		local deps = node.deps
		for i = 1, #deps, 3 do
			deps[i + 1] = link(deps[i], node, i)
		end
	end
	node[n + 1], node[n + 2] = comp, place
	return n + 1
end

-- Nobody follows this derived value any more.
local function rest(node)
	node.dirty, node.checked = false, -1
	local deps = node.deps
	for i = 1, #deps, 3 do
		if deps[i + 1] > 0 then
			local up = deps[i]
			unlink(up, deps[i + 1])
			deps[i + 1] = 0
			if up.fn and #up == 0 then
				rest(up)
			end
		end
	end
end

-- Forgets what `comp` read from the place `from` on.
local function unwatch(comp, from)
	local deps = comp.deps
	for i = #deps - 2, from, -3 do
		local node, at = deps[i], deps[i + 1]
		deps[i + 2], deps[i + 1], deps[i] = nil, nil, nil
		if at > 0 then
			unlink(node, at)
			if node.fn and #node == 0 then
				rest(node)
			end
		end
	end
end

local function follow(node)
	local comp = follower
	local mark = comp.stamp
	if node.stamp == mark or running() ~= followerThread then
		return
	end
	node.stamp = mark
	local deps, at = comp.deps, comp.cursor
	comp.cursor = at + 3
	local value = node.value
	if value == nil then
		value = NONE
	end
	if deps[at] == node then
		deps[at + 2] = value
		return
	end
	if deps[at] ~= nil then
		unwatch(comp, at)
	end
	deps[at], deps[at + 1], deps[at + 2] = node, 0, value
	if comp.seq or #comp > 0 then
		deps[at + 1] = link(node, comp, at)
	end
end

local function notify(node)
	for i = 1, #node, 2 do
		local comp = node[i]
		if comp.seq then
			if not comp.queued then
				comp.queued = true
				if waiting > 0 and queue[waiting].seq < comp.seq then
					unsorted = true
				end
				waiting += 1
				queue[waiting] = comp
			end
		elseif not comp.dirty then
			comp.dirty = true
			notify(comp)
		end
	end
end

---- Runs.

-- Several properties in one effect: each again alone, so that the others are right, and each reports its own error.
local function runApart(comp)
	for i = 1, comp.parts do
		comp.only = i
		local ok, err = pcall(resultOf, comp)
		if not ok then
			core.report(`{where(comp)}, {i}: {plainError(err)}`, comp)
		end
	end
	comp.only = nil
end

-- Gives whether it ended well, and its result or the text of its error.
local function run(comp)
	stamp += 1
	comp.stamp, comp.cursor = stamp, 1
	local lastFollower, lastThread, lastOwner = follower, followerThread, owner
	follower, followerThread, owner = comp, running(), comp
	local ok, result = pcall(resultOf, comp)
	if not ok then
		if comp.parts then
			runApart(comp)
			ok, result = true, nil
		else
			result = plainError(result)
		end
	end
	follower, followerThread, owner = lastFollower, lastThread, lastOwner
	local last = comp.cursor
	if #comp.deps >= last then
		unwatch(comp, last)
	end
	return ok, result
end

local refresh

local function hasChanged(comp)
	local deps = comp.deps
	for i = 1, #deps, 3 do
		local node = deps[i]
		if node.fn then
			refresh(node)
		end
		local value = node.value
		if value == nil then
			value = NONE
		end
		if not isSame(deps[i + 2], value) then
			return true
		end
	end
	return false
end

-- Works a derived value out again if something that it read has changed.
function refresh(node)
	if node.busy then
		error(`the derived value of {where(node)} needs itself`, 0)
	end
	if node.checked == clock or (#node > 0 and not node.dirty and node.known) then
		return
	end
	node.busy = true
	if not node.known or hasChanged(node) then
		local ok, result = run(node)
		if ok then
			node.failed, node.value = nil, result
		else
			-- A new table each time, so it is never the value that somebody saw.
			node.failed, node.value = result, { result }
		end
		node.known = true
	end
	node.busy, node.dirty, node.checked = false, false, clock
end

---- Ends. What a scope owns ends one after the other, the last begun first: cleanups, scopes, effects, and coroutines. A cleanup may wait, and
---- what was begun before it waits for it, as that may have what it still needs. Only scopes, effects and coroutines next to each other end
---- side by side. An `ending` says how far that is:
----   owned, at     what is to end, and the place of the next one
----   first         how many cleanups, or the body of the scope, still work: nothing else begins
----   beside        how many others still work: no cleanup begins
----   isHurried     the time is up, or it is an effect that runs again: all begins at once
----   isOver        everything is through
----   isLate        the time is up. Whoever waits goes on
----   told          the endings around it that wait for this one
----   waiting       the coroutines that wait in `core.waitFor`

local endNode, proceed
-- The ending that is at work now, for the scopes it ends itself: only the outermost has a clock. Not for what a cleanup does.
local around = nil
-- What ends a coroutine instead of `task.cancel`. See `core.onStop`.
local stopOf = setmetatable({}, { __mode = "k" })
-- The ending that waits for a coroutine.
local endingOf = setmetatable({}, { __mode = "k" })

local function newEnding(node, owned)
	return { node = node, owned = owned, at = if owned then #owned else 0, first = 0, beside = 0, isHurried = false, isOver = false, isLate = false }
end

local function wake(ending)
	local threads = ending.waiting
	if not threads then
		return
	end
	ending.waiting = nil
	local last = around
	around = nil
	for _, thread in threads do
		if coroutine.status(thread) == "suspended" then
			task.spawn(thread)
		end
	end
	around = last
end

local function runCleanup(ending, run)
	local node, hasWaited = ending.node, false
	local thread = coroutine.create(function()
		local ok, result = xpcall(run, caught)
		if not ok then
			core.report(result.err, node, result.trace)
		end
		if hasWaited then
			ending.first -= 1
			proceed(ending)
		end
	end)
	local last = around
	around = nil
	coroutine.resume(thread)
	around = last
	if coroutine.status(thread) == "suspended" then
		hasWaited = true
		ending.first += 1
	end
end

-- Counts what `inner` still waits for in `ending` too.
local function waitBeside(ending, inner)
	ending.beside += 1
	inner.told = inner.told or {}
	table.insert(inner.told, ending)
	ending.inner = ending.inner or {}
	table.insert(ending.inner, inner)
end

-- Stops a coroutine. One with a `stop` of its own may work on: it counts in `ending[count]` until it is through. See `leave`.
local function stopThread(thread, ending, count: string)
	local stop = stopOf[thread]
	if stop then
		stopOf[thread] = nil
		ending[count] += 1
		endingOf[thread] = { ending = ending, count = count }
		local last = around
		around = nil
		local ok, result = xpcall(stop, caught)
		around = last
		if not ok then
			core.report(result.err, ending.node, result.trace)
		end
	elseif coroutine.status(thread) == "suspended" then
		task.cancel(thread)
	elseif coroutine.status(thread) ~= "dead" then
		-- It is what ends its own scope. When it comes to wait, it goes no further.
		task.defer(function()
			if coroutine.status(thread) == "suspended" then
				task.cancel(thread)
			end
		end)
	end
end

function proceed(ending)
	if ending.isAtWork or ending.isOver then
		return
	end
	ending.isAtWork = true
	local last = around
	around = ending
	while ending.at > 0 and (ending.first == 0 or ending.isHurried) do
		local it = ending.owned[ending.at]
		if type(it) == "function" then
			if ending.beside > 0 and not ending.isHurried then
				break
			end
			ending.at -= 1
			runCleanup(ending, it)
		elseif type(it) == "thread" then
			ending.at -= 1
			stopThread(it, ending, "beside")
		else
			ending.at -= 1
			local inner = endNode(it)
			if inner then
				waitBeside(ending, inner)
			end
		end
	end
	around = last
	ending.isAtWork = false
	if ending.at > 0 or ending.first > 0 or ending.beside > 0 then
		return
	end
	ending.isOver = true
	if ending.clock then
		task.cancel(ending.clock)
	end
	wake(ending)
	for _, outer in ending.told or {} do
		outer.beside -= 1
		proceed(outer)
	end
end

-- The time of `ending` is up: everything that has not begun begins now, and those that still work are named.
local function hurry(ending)
	if ending.isOver or ending.isLate then
		return
	end
	ending.isHurried, ending.isLate = true, true
	proceed(ending)
	-- A scope inside that still works is named by itself.
	local inside = 0
	for _, inner in ending.inner or {} do
		hurry(inner)
		inside += if inner.isOver then 0 else 1
	end
	if ending.first + ending.beside > inside then
		core.report(`{ending.node.name or "a scope"} should have ended {MOST_SECONDS} seconds ago, and still works`, ending.node)
	end
	wake(ending)
end

local function setClock(ending)
	if around or ending.isOver or ending.clock then
		return
	end
	ending.clock = task.delay(MOST_SECONDS, function()
		ending.clock = nil
		hurry(ending)
	end)
end

-- Whether the end that `core.endNode` gave is through.
function core.done(ending): boolean
	return ending == nil or ending.isOver
end

-- Waits until that end is through, or until its time is up: five seconds after the outermost scope began to end.
function core.waitFor(ending)
	if ending and not ending.isOver and not ending.isLate then
		ending.waiting = ending.waiting or {}
		table.insert(ending.waiting, running())
		coroutine.yield()
	end
end

-- Lets go of what has ended, now and then, but not of what is still at it.
local function prune(parent)
	if not (parent and parent.owned) then
		return
	end
	parent.gone = (parent.gone or 0) + 1
	if parent.gone > 8 and parent.gone * 2 > #parent.owned then
		local kept = {}
		for _, it in parent.owned do
			if type(it) ~= "table" or not it.ended or (it.ending and not it.ending.isOver) then
				table.insert(kept, it)
			end
		end
		parent.owned, parent.gone = kept, 0
	end
end

-- Ends a scope or an effect. Gives what is not through yet, or nil. Whoever ends it a second time gets the same.
function endNode(node)
	if node.ended then
		local ending = node.ending
		return if ending and not ending.isOver then ending else nil
	end
	node.ended = true
	local owned, body, late = node.owned, node.body, node.late
	node.owned = false
	local ending = nil
	if owned or body or late then
		ending = newEnding(node, owned)
		node.ending = ending
		-- The cleanups of an effect never wait for each other, as it may have to run again.
		ending.isHurried = node.seq ~= nil
		if body then
			node.body = nil
			stopThread(body, ending, "first")
		end
		if late and not late.isOver then
			waitBeside(ending, late)
		end
		proceed(ending)
		setClock(ending)
	end
	if node.deps then
		unwatch(node, 1)
	end
	prune(node.parent)
	if node.with then
		prune(node.with)
	end
	return if ending and not ending.isOver then ending else nil
end
core.endNode = endNode

-- Whether `scope` has ended, also while its end still waits. For code that runs later: `core.current()` is asked before.
function core.hasEnded(scope): boolean
	return scope.ended == true
end

---- Effects that are to run.

-- Runs an effect once more: first it ends what the last run began.
local function runAgain(comp)
	if comp.owned then
		local ending = newEnding(comp, comp.owned)
		comp.owned = false
		ending.isHurried = true
		if comp.late and not comp.late.isOver then
			waitBeside(ending, comp.late)
		end
		proceed(ending)
		comp.late = if ending.isOver then nil else ending
		if comp.ended then
			return -- One of its cleanups ended it.
		end
	end
	local ok, err = run(comp)
	if not ok then
		core.report(`{where(comp)}: {err}`, comp)
	end
end

-- Effects that set what they read, round and round: names them and lets them be.
local function stopLoop(counted)
	local names, seen = {}, {}
	for comp, times in counted do
		local name = where(comp)
		if times > MOST_RUNS / 2 and not seen[name] then
			seen[name] = true
			table.insert(names, name)
		end
	end
	table.sort(names)
	for i = 1, waiting do
		queue[i].queued = false
	end
	table.clear(queue)
	waiting = 0
	core.report(`effects that never come to rest, stopped after {MOST_RUNS} runs: {table.concat(names, ", ")}`)
end

local function drain()
	if draining or depth > 0 then
		return
	end
	draining = true
	local began = stamp
	local counted = {}
	while waiting > 0 do
		if unsorted then
			table.sort(queue, function(a, b)
				return a.seq > b.seq
			end)
			unsorted = false
		end
		local comp = queue[waiting]
		queue[waiting] = nil
		waiting -= 1
		comp.queued = false
		if comp.ended or not hasChanged(comp) then
			continue
		end
		-- It ran in this round already. Most run once, and need no counting.
		if comp.stamp > began then
			counted[comp] = (counted[comp] or 1) + 1
			if counted[comp] > MOST_RUNS then
				stopLoop(counted)
				break
			end
		end
		runAgain(comp)
	end
	draining = false
end

-- Tells the followers of a node, and runs them if nothing is at work. Most have one, an effect, while nothing waits. That one needs neither
-- the queue nor the question whether something changed, as at rest every effect has seen the last value.
local function tell(node)
	local comp = node[1]
	if draining or depth > 0 or waiting > 0 or node[3] or not comp.seq then
		notify(node)
	else
		draining = true
		runAgain(comp)
		draining = false
	end
	if waiting > 0 then
		drain()
	end
end

---- What a program begins.

-- The scope in which the code runs that asks, or nil.
function core.current()
	if owner and followerThread == running() then
		return owner
	end
	return scopeOf[running()]
end

local function own(what, it, level)
	local scope = core.current()
	if not scope then
		error(`{what} belongs to nothing here: nobody would ever end it`, level)
	elseif scope.ended then
		error(`{what} in a scope that has ended`, level)
	elseif scope.fn and not scope.seq then
		error(`{what} inside a derived value: it only works a value out`, level)
	elseif scope.isListener then
		-- Marked by who runs plain functions in it, with `core.runIn`: what one began would pile up from call to call.
		error(`{what} belongs to nothing here: a plain function that is called again and again cannot keep it`, level)
	end
	if scope.owned then
		table.insert(scope.owned, it)
	else
		scope.owned = { it }
	end
	return scope
end

-- Runs `run` when the scope around it ends, or before the effect around it runs again. In a scope that has ended it runs at once, so that nothing
-- is left, and the error is that of anything else that is begun there.
function core.cleanup(run)
	local scope = core.current()
	if scope and scope.ended then
		local ending = if scope.ending and not scope.ending.isOver then scope.ending else newEnding(scope)
		runCleanup(ending, run)
		if ending.first > 0 then
			scope.ending = ending
			setClock(ending)
		end
	end
	own("a cleanup", run, 3)
end

local function begin(comp)
	comp.parent = own("an effect", comp, 4)
	-- What it sets waits until it is through.
	local was = draining
	draining = true
	local ok, err = run(comp)
	draining = was
	if not ok then
		core.report(`{where(comp)}: {err}`, comp)
	end
	if #comp.deps == 0 and not comp.owned then
		-- It read nothing that can change, so it never runs again.
		comp.ended = true
		local owned = comp.parent.owned
		if owned and owned[#owned] == comp then
			owned[#owned] = nil
		end
	end
	drain()
end

-- Runs `fn` now, and again when something that it read has changed. It cannot wait. Gives a function that ends it.
function core.effect(fn, name: string?)
	made += 1
	-- All fields at once: a table that grows takes more room.
	local comp = { fn = fn, seq = made, queued = false, deps = table.create(3), parent = false, stamp = 0, cursor = 1, owned = false }
	if name then
		comp.name = name
	end
	begin(comp)
	return function()
		endNode(comp)
	end
end

-- One effect for several properties: `fn(only)` works out all, or only the one of that number. If one fails, the others are right.
function core.group(parts: number, fn, name: string?)
	made += 1
	-- Eight fields, so without `owned`: a ninth doubles the table.
	local comp = { fn = fn, seq = made, queued = false, deps = table.create(3), parent = false, stamp = 0, cursor = 1, parts = parts }
	if name then
		comp.name = name
	end
	begin(comp)
end

function core.state(value)
	return { value = value }
end

-- A value that `fn` works out, once for each change of what it reads, and only when somebody asks.
function core.derived(fn, name: string?)
	return { fn = fn, checked = -1, deps = {}, dirty = false, busy = false, name = name }
end

-- The value of a state or a derived value, which the effect around it follows from now on.
function core.value(node)
	if node.fn then
		refresh(node)
	end
	if follower then
		follow(node)
	end
	if node.failed then
		error(node.failed, 0)
	end
	return node.value
end

local function mayChange()
	if follower and followerThread == running() and not follower.seq then
		error("a derived value changes nothing", 3)
	end
end

function core.set(node, value)
	mayChange()
	if isSame(node.value, value) then
		return
	end
	node.value = value
	clock += 1
	if node[1] then
		tell(node)
	end
end

-- Runs `f`, and the effects of all it changes once, after it.
function core.batch(f)
	depth += 1
	local ok, result = pcall(f)
	depth -= 1
	drain()
	if not ok then
		error(result, 0)
	end
	return result
end

-- Runs `f` without following what it reads.
function core.untracked(f)
	local was = follower
	follower = nil
	local ok, result = pcall(f)
	follower = was
	if not ok then
		error(result, 0)
	end
	return result
end

---- Scopes.

-- What a coroutine that belongs to `scope` does when it is through.
local function leave(scope, thread)
	stopOf[thread] = nil
	if scope.body == thread then
		scope.body = nil
	elseif scope.owned then
		-- Mostly it was begun last.
		local owned = scope.owned
		if owned[#owned] == thread then
			owned[#owned] = nil
		else
			local at = table.find(owned, thread)
			if at then
				table.remove(owned, at)
			end
		end
	end
	local waits = endingOf[thread]
	if waits then
		endingOf[thread] = nil
		waits.ending[waits.count] -= 1
		proceed(waits.ending)
	end
end

local function addThread(scope, thread)
	if scope.owned then
		table.insert(scope.owned, thread)
	else
		scope.owned = { thread }
	end
end

-- Runs `f` in a coroutine of its own that belongs to `scope` and stops with it. Gives whether it went well until it waited for the first time,
-- and its error if not. A later error is reported, and one of the `body` ends the scope.
local function start(scope, isBody, f, ...)
	local hasWaited = false
	local thread
	thread = coroutine.create(function(...)
		local ok, result = xpcall(f, caught, ...)
		leave(scope, thread)
		if ok then
			return true
		end
		if hasWaited then
			core.report(result.err, scope, result.trace)
			if isBody then
				endNode(scope)
			end
		end
		return false, result
	end)
	scopeOf[thread] = scope
	if isBody then
		scope.body = thread
	else
		addThread(scope, thread)
	end
	local _, ok, result = coroutine.resume(thread, ...)
	hasWaited = true
	if ok == false and coroutine.status(thread) == "dead" then
		return false, result
	end
	return true
end

-- What ends the coroutine that calls this, instead of `task.cancel`, which runs nothing of it any more. The end of its scope waits until it is
-- through. When that has ended already, `stop` is called at once.
function core.onStop(stop)
	local thread = running()
	local scope = scopeOf[thread]
	if scope and scope.ended then
		stop()
	else
		stopOf[thread] = stop
	end
end

-- Runs `f`, which may wait, in a scope of its own inside the one around it, or beside all with `isRoot`. Gives a function that ends it, which gives
-- what `core.endNode` does, and the scope. An error before `f` waits for the first time ends the scope and goes on to the caller.
function core.scope(f, name: string?, isRoot: boolean?)
	local scope = { name = name }
	if not isRoot then
		scope.parent = own("a scope", scope, 3)
	end
	local ok, err = start(scope, true, f)
	if not ok then
		endNode(scope)
		error(err.err, 0)
	end
	return function()
		return endNode(scope)
	end, scope
end

-- A scope with two ends: it lies in `parent`, and ends with `with` too, as what a service does for a player. Its errors are reported.
-- Gives the scope, or nil when one of the two has ended.
function core.scopeIn(parent, with, f, name: string?, ...)
	if parent.ended or (with and with.ended) then
		return nil
	end
	local scope = { name = name, parent = parent, with = with }
	for _, from in { parent, with } do
		if from.owned then
			table.insert(from.owned, scope)
		else
			from.owned = { scope }
		end
	end
	local ok, err = start(scope, true, f, ...)
	if not ok then
		endNode(scope)
		core.report(err.err, scope, err.trace)
	end
	return scope
end

-- A piece of a screen: a scope that never waits, so it needs no coroutine. Only for places that cannot wait anyway, inside an effect.
-- `f(first, second)` runs in it. `scope` can be a table of the caller's that becomes the scope. Gives the scope, and what `f` gave.
function core.piece(parent, f, first, scope, second)
	if parent.ended then
		return nil
	end
	if scope then
		scope.parent = parent
	else
		scope = { parent = parent, owned = false }
	end
	if parent.owned then
		table.insert(parent.owned, scope)
	else
		parent.owned = { scope }
	end
	local lastFollower, lastThread, lastOwner = follower, followerThread, owner
	follower, followerThread, owner = nil, running(), scope
	local ok, result = pcall(f, first, second)
	follower, followerThread, owner = lastFollower, lastThread, lastOwner
	if not ok then
		endNode(scope)
		core.report(plainError(result), scope)
		return scope
	elseif scope.ended then
		return scope -- Something in it ended it, so there is nothing to show.
	end
	return scope, result
end

-- Runs `f` beside the code that calls this. It stops with the scope around it, and is not begun in one that has ended. In an effect that is the scope
-- outside, as an effect cannot wait.
function core.spawn(f, ...)
	local scope = core.current()
	while scope and scope.seq do
		scope = scope.parent
	end
	if not scope then
		task.spawn(f, ...)
	elseif not scope.ended then
		local ok, err = start(scope, false, f, ...)
		if not ok then
			core.report(err.err, scope, err.trace)
		end
	end
end

-- Runs `f` in the coroutine that calls this, which belongs to `scope` until `f` is through, and stops with it. For what Roblox calls: a listener has
-- no scope. Its error is reported. In a scope that has ended it does nothing.
function core.runIn(scope, f, ...)
	if scope.ended then
		return
	end
	local thread = running()
	local lastScope, lastStop = scopeOf[thread], stopOf[thread]
	scopeOf[thread], stopOf[thread] = scope, nil
	addThread(scope, thread)
	local ok, result = xpcall(f, caught, ...)
	leave(scope, thread)
	scopeOf[thread], stopOf[thread] = lastScope, lastStop
	if not ok then
		core.report(result.err, scope, result.trace)
	end
end

---- State objects. What lies in one is frozen, so nobody can change a list or an entry behind its back. A class or a value of Roblox stays as it is.

local methods = {}

-- The fields of a state object, or nil for anything else.
local function fieldsOf(value)
	return if typeof(value) == "userdata" then getmetatable(value)[FIELDS] else nil
end
core.fieldsOf = fieldsOf

-- `old` lies in the state already. A table that comes in frozen may still hold some that are not.
local function freeze(value, old)
	if type(value) ~= "table" or value == old or getmetatable(value) ~= nil then
		return value
	end
	local known = if type(old) == "table" and getmetatable(old) == nil then old else nil
	for key, inner in value do
		if type(inner) == "table" then
			freeze(inner, known and known[key])
		end
	end
	return if table.isfrozen(value) then value else table.freeze(value)
end

-- The last two lists that were compared, and the answer. Whoever freezes a new list asks first, and each list on the screen asks the same
-- right after. Only frozen lists are kept here, which never change; weak, so that this keeps none alive.
local compared = setmetatable({}, { __mode = "v" })
local comparedStart, comparedEnd = 0, 0

-- How many entries two lists have in common, the same table each, at their start and then at their end.
local function compare(old, new)
	if compared[1] == old and compared[2] == new then
		return comparedStart, comparedEnd
	end
	local n, m = #old, #new
	local most = math.min(n, m)
	-- Counted loops: a `while` takes a third longer over a long list.
	local first = most
	for i = 1, most do
		if old[i] ~= new[i] then
			first = i - 1
			break
		end
	end
	local last, further = most - first, m - n
	for i = n, n - last + 1, -1 do
		if old[i] ~= new[i + further] then
			last = n - i
			break
		end
	end
	return first, last
end
core.compare = compare

-- The same as `freeze`, for a list whose old one lies in the state: what both have needs no look.
local function freezeList(value, old)
	if type(old) ~= "table" or type(value) ~= "table" or getmetatable(value) ~= nil then
		return freeze(value)
	end
	compared[1], compared[2] = nil, nil
	local first, last = compare(old, value)
	for i = first + 1, #value - last do
		freeze(value[i])
	end
	if not table.isfrozen(value) then
		table.freeze(value)
	end
	compared[1], compared[2] = old, value
	comparedStart, comparedEnd = first, last
	return value
end

local function watched(fields, key)
	local nodes = fields[FIELDS]
	if not nodes then
		nodes = {}
		fields[FIELDS] = nodes
	end
	local node = nodes[key]
	if not node then
		node = { value = fields[key] }
		nodes[key] = node
	end
	return node
end

local function store(fields, key, value)
	local shape = fields[SHAPE][key]
	if shape and shape.k == "object" then
		-- An object in an object has a fixed place, so what comes is taken over field by field.
		local from = fieldsOf(value) or value
		if type(from) ~= "table" then
			error(`{key} is not an object`, 3)
		end
		local inner = fieldsOf(fields[key])
		depth += 1
		for name in inner do
			if not HIDDEN[name] and from[name] == nil then
				store(inner, name, nil)
			end
		end
		for name, one in from do
			if not HIDDEN[name] then
				store(inner, name, one)
			end
		end
		depth -= 1
		return
	end
	local old = fields[key]
	if isSame(old, value) then
		return
	end
	if type(value) == "table" then
		value = if shape and shape.k == "list" then freezeList(value, old) else freeze(value, old)
	end
	fields[key] = value
	clock += 1
	local nodes = fields[FIELDS]
	local node = nodes and nodes[key]
	if node then
		node.value = value
		if node[1] then
			notify(node)
		end
	end
end

function methods.__index(self, key)
	return core.get(self, key)
end

function methods.__newindex(self, key, value)
	core.put(self, key, value)
end

function methods.__iter(self)
	local plain = {}
	for key in fieldsOf(self) do
		if not HIDDEN[key] then
			plain[key] = core.get(self, key)
		end
	end
	return next, plain
end

function methods.__tostring(self)
	local all = {}
	for key, value in self do
		table.insert(all, `{key} = {value}`)
	end
	table.sort(all)
	return `state \{ {table.concat(all, ", ")} }`
end

-- A state object with the fields of `value`. `shape` is `{ k = "object", f = … }`, where `f` has the shape of each field that is an object
-- itself, or `{ k = "list" }`. With `hook`, whoever sets a field calls `hook(key, value)` instead: the object can only be read, and `core.receive` is how a value comes in.
function core.object(value, shape, hook)
	local fields = {}
	for key, one in fieldsOf(value) or value do
		if not HIDDEN[key] then
			local inner = shape.f[key]
			fields[key] = if inner and inner.k == "object" then core.object(one, inner, hook) else freeze(one)
		end
	end
	-- `false`, as Luau finds a field faster than it finds that there is none.
	fields[SHAPE], fields[HOOK] = shape.f, hook or false
	local self = newproxy(true)
	local meta = getmetatable(self)
	for name, method in methods do
		meta[name] = method
	end
	meta[FIELDS] = fields
	table.freeze(meta)
	return self
end

-- What the compiler writes for `self.key`, when the type says that `self` is a state object.
function core.get(self, key)
	local fields = getmetatable(self)[FIELDS]
	if follower then
		local nodes = fields[FIELDS]
		follow(nodes and nodes[key] or watched(fields, key))
	end
	return fields[key]
end

-- And for `self.key = value`.
function core.put(self, key, value)
	if follower then
		mayChange()
	end
	local fields = getmetatable(self)[FIELDS]
	if fields[HOOK] then
		fields[HOOK](key, value)
		return
	end
	local old = fields[key]
	if type(value) == "table" or type(old) == "userdata" then
		store(fields, key, value)
		if waiting > 0 then
			drain()
		end
		return
	end
	if isSame(old, value) then
		return
	end
	fields[key] = value
	clock += 1
	local nodes = fields[FIELDS]
	local node = nodes and nodes[key]
	if node then
		node.value = value
		if node[1] then
			tell(node)
		end
	end
end

-- Sets a field past the `hook` of its object: what the other side of it says.
function core.receive(self, key, value)
	store(getmetatable(self)[FIELDS], key, value)
	if waiting > 0 then
		drain()
	end
end

return core
