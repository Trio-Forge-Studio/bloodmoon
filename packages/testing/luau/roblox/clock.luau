-- Roblox's task scheduler with a time of its own. Time stands still while code runs and moves from frame to
-- frame, so `task.wait(5)` takes no real time and every run is the same.

local FRAME = 1 / 60
-- A reading of the clock moves it, so that `while os.clock() < limit do end` ends.
local READING = 1e-6
-- What `os.clock` says at first. Roblox counts from a moment long before the program: one that begins with "never happened yet"
-- as 0 and asks how long ago that was, as `debounce` does, must not take it for a moment ago.
local LONG_AGO = 10000
-- The least a `wait()` takes, from Roblox's documentation.
local LEGACY_LEAST = 0.029
-- Roblox stops signals that fire each other at this depth when they are deferred.
local SIGNAL_DEPTH = 10
-- The owner of code that no test has started, such as what a file starts while it loads.
local NOBODY = {}
-- A thread that defers itself for ever would never let the frame end.
local DEFER_DEPTH = 1000

-- Whose code runs: the test that has started it, and the player at whose computer it runs, or none for the world's own side.
type Owner = { test: any, player: any? }

type Timer = { due: number, order: number, thread: thread, args: any, quiet: boolean, dead: boolean }

-- report(thrown, trace): an error in a thread that nobody waits for.
-- epoch(): seconds since 1970 when the world begins.
return function(report: (any, string) -> (), epoch: () -> number)
	local clock = {}
	local frame = 0
	local readings = 0
	local order = 0
	local depth = 0
	local started = epoch()
	-- Sorted by the time they are due, then by the order they were asked for.
	local modern: { Timer } = {}
	local legacy: { Timer } = {}
	local deferred: { any } = {}
	-- Why a thread sleeps, for the message when nothing can wake it.
	local reasons: { [thread]: string } = setmetatable({}, { __mode = "k" }) :: any
	-- Whose code a thread runs: its test is what `clock.whose` said when it was made. `current` is that of what runs now.
	local owners: { [thread]: Owner } = setmetatable({}, { __mode = "k" }) :: any
	local current: Owner? = nil
	-- The owner of what a test starts on the world's own side, by the test.
	local plain: { [any]: Owner } = {}
	-- Players who have left: nothing runs on their computers any more, but for threads that `within` has only lent to them.
	local gone: { [any]: boolean } = setmetatable({}, { __mode = "k" }) :: any
	local lent: { [thread]: boolean } = setmetatable({}, { __mode = "k" }) :: any
	local points: { [string]: () -> () } = {}
	-- What waits for the next frame: connections, and threads in `Heartbeat:Wait()`.
	local watchers: () -> (number, number) = function()
		return 0, 0
	end

	local function now(): number
		return frame * FRAME
	end

	local function read(): number
		readings += 1
		return LONG_AGO + now() + readings * READING
	end

	-- For whom new code starts when no thread of the clock runs: the test that runs, which only the world knows.
	function clock.whose(): any
		return nil
	end

	local function owner(): Owner
		if current then
			return current
		end
		local test = clock.whose() or NOBODY
		plain[test] = plain[test] or { test = test }
		return plain[test]
	end

	local function is_over(whose: Owner?): boolean
		return whose ~= nil and whose.player ~= nil and gone[whose.player] == true
	end

	-- Runs `work`, which does not raise, as code of `whose`.
	local function run_for(whose: any, work: (...any) -> (), ...: any)
		local before = current
		current = whose
		work(...)
		current = before
	end

	local function go_on(thread: thread, ...: any)
		local ok, thrown = coroutine.resume(thread, ...)
		if not ok then
			report(thrown, debug.traceback(thread))
		end
	end

	local function resume(thread: thread, ...: any)
		reasons[thread] = nil
		local whose = owners[thread] or current
		if not is_over(whose) or lent[thread] then
			run_for(whose, go_on, thread, ...)
		end
	end

	-- A thread that is not of `create` gets its owner where it first meets the clock.
	local function own(thread: thread): thread
		owners[thread] = owners[thread] or owner()
		return thread
	end

	local function finished(kept: Owner?, before: Owner?, was_lent: boolean?, ok: boolean, ...: any): ...any
		local thread = coroutine.running()
		owners[thread], current, lent[thread] = kept :: any, before, was_lent :: any
		if not ok then
			error((...), 0)
		end
		return ...
	end

	-- Runs `work` in the thread that asks, at the computer of `player`, or on the world's own side without one. What it starts
	-- stays there. `caught` gets what it throws where it was thrown, and gives what to throw on.
	local function within(player: any, caught: (any) -> any, work: (...any) -> ...any, ...: any): ...any
		local thread, before = coroutine.running(), owner()
		local kept, was_lent = owners[thread], lent[thread]
		local whose = { test = before.test, player = player }
		owners[thread], current, lent[thread] = whose, whose, true
		return finished(kept, before, was_lent, xpcall(work, caught, ...))
	end

	-- The error is caught inside the thread, where its trace still is.
	local function create(work: (...any) -> ...any): thread
		return own(coroutine.create(function(...)
			xpcall(work, function(thrown)
				report(thrown, debug.traceback(nil, 2))
			end, ...)
		end))
	end

	local function to_thread(work: any, called: string): thread
		if type(work) == "thread" then
			return own(work)
		elseif type(work) == "function" then
			return create(work)
		end
		error(`invalid argument #1 to '{called}' (function or thread expected)`, 3)
	end

	local function to_seconds(value: any, called: string): number
		if value == nil then
			return 0
		end
		local seconds = tonumber(value)
		if seconds == nil then
			error(`invalid argument #1 to '{called}' (number expected, got {typeof(value)})`, 3)
		end
		-- Neither a negative time nor NaN waits.
		return if seconds > 0 then seconds else 0
	end

	-- `quiet`: a timer that wakes nobody, and is no reason to go on waiting.
	local function schedule(timers: { Timer }, seconds: number, thread: thread, args: any, quiet: boolean?): Timer
		order += 1
		local timer: Timer =
			{ due = now() + seconds, order = order, thread = thread, args = args, quiet = quiet == true, dead = false }
		local low, high = 1, #timers + 1
		while low < high do
			local middle = (low + high) // 2
			if timers[middle].due <= timer.due then
				low = middle + 1
			else
				high = middle
			end
		end
		table.insert(timers, low, timer)
		return timer
	end

	-- The first frame at or after `due`, and never this one: a thread that waits gives way for a frame.
	local function frame_of(due: number): number
		return math.max(frame + 1, math.ceil(due / FRAME - 1e-6))
	end

	-- Takes out those that are due before it runs any, so one that waits again does not run twice in a frame.
	local function run_timers(timers: { Timer })
		local count = 0
		while count < #timers and timers[count + 1].due <= now() + FRAME * 1e-6 do
			count += 1
		end
		if count == 0 then
			return
		end
		local due = table.move(timers, 1, count, 1, {})
		table.move(timers, count + 1, #timers, 1)
		for _ = 1, count do
			table.remove(timers)
		end
		for _, timer in due do
			-- `task.cancel` leaves its thread dead.
			if not timer.dead and coroutine.status(timer.thread) == "suspended" then
				resume(timer.thread, timer.args())
			end
		end
	end

	-- What was deferred during a point of the frame runs at its end, until nothing is left.
	local function flush()
		local at = 1
		while at <= #deferred do
			local entry = deferred[at]
			at += 1
			depth = entry.depth
			run_for(entry.owner, entry.run)
		end
		table.clear(deferred)
		depth = 0
	end

	local function point(name: string)
		local run = points[name]
		if run then
			run()
			flush()
		end
	end

	-- The order is from Roblox's documentation of deferred events ("resumption points").
	local function step(target: number)
		frame = target
		point("PreRender")
		run_timers(legacy)
		flush()
		point("PreAnimation")
		point("PreSimulation")
		point("PostSimulation")
		run_timers(modern)
		flush()
		point("Heartbeat")
	end

	local function first_due(timers: { Timer }): number?
		for _, timer in timers do
			local thread = timer.thread
			if
				not timer.quiet
				and not timer.dead
				and coroutine.status(thread) == "suspended"
				and (lent[thread] or not is_over(owners[thread]))
			then
				return timer.due
			end
		end
		return nil
	end

	local task = {}
	clock.task = task

	function task.spawn(work: any, ...: any): thread
		local thread = to_thread(work, "spawn")
		if coroutine.status(thread) ~= "suspended" then
			-- Without arguments Roblox says nothing.
			if select("#", ...) > 0 then
				error("cannot spawn non-suspended coroutine with arguments", 2)
			end
			return thread
		end
		resume(thread, ...)
		return thread
	end

	function task.defer(work: any, ...: any): thread
		local thread = to_thread(work, "defer")
		local args = table.pack(...)
		clock.defer(function()
			if coroutine.status(thread) == "suspended" then
				resume(thread, table.unpack(args, 1, args.n))
			end
		end, DEFER_DEPTH, "task.defer")
		return thread
	end

	function task.delay(seconds: any, work: any, ...: any): thread
		local length = to_seconds(seconds, "delay")
		local thread = to_thread(work, "delay")
		local args = table.pack(...)
		if length < math.huge then
			schedule(modern, length, thread, function()
				return table.unpack(args, 1, args.n)
			end)
		end
		return thread
	end

	function task.wait(seconds: any): number
		local length = to_seconds(seconds, "wait")
		local thread = coroutine.running()
		local start = now()
		reasons[own(thread)] = `task.wait({if seconds == nil then "" else length})`
		if length < math.huge then
			schedule(modern, length, thread, function()
				-- Subtracting two frames can give a hair less than was asked for, which Roblox never does.
				return math.max(now() - start, length)
			end)
		end
		return coroutine.yield()
	end

	function task.cancel(thread: any)
		if type(thread) ~= "thread" then
			error(`invalid argument #1 to 'cancel' (thread expected, got {typeof(thread)})`, 2)
		end
		if not pcall(coroutine.close, thread) then
			error("cannot cancel thread", 2)
		end
	end

	-- The three old functions. They hand on how long it took and the time of the game.
	local function legacy_args(length: number)
		local start = now()
		return function()
			return math.max(now() - start, length), now()
		end
	end

	function clock.legacy_wait(seconds: any): (number, number)
		local length = math.max(to_seconds(seconds, "wait"), LEGACY_LEAST)
		local thread = coroutine.running()
		reasons[own(thread)] = "wait()"
		if length < math.huge then
			schedule(legacy, length, thread, legacy_args(length))
		end
		return coroutine.yield()
	end

	function clock.legacy_delay(seconds: any, work: any)
		local length = math.max(to_seconds(seconds, "delay"), LEGACY_LEAST)
		if type(work) ~= "function" then
			error(`invalid argument #2 to 'delay' (function expected, got {typeof(work)})`, 2)
		end
		if length < math.huge then
			schedule(legacy, length, create(work), legacy_args(length))
		end
	end

	function clock.legacy_spawn(work: any)
		if type(work) ~= "function" then
			error(`invalid argument #1 to 'spawn' (function expected, got {typeof(work)})`, 2)
		end
		schedule(legacy, 0, create(work), legacy_args(0))
	end

	-- For the other parts, not for programs.

	-- For what Roblox writes to the output and does not throw.
	function clock.say(_: string) end

	clock.now = now
	clock.read = read
	clock.resume = resume
	clock.owner = owner
	clock.is_over = is_over
	clock.within = within
	clock.nobody = NOBODY
	clock.run_for = run_for
	clock.create = create

	-- The player at whose computer the code runs that asks. None on the world's own side.
	function clock.player(): any
		return if current then current.player else nil
	end

	-- What still waits at this player's computer never goes on.
	function clock.leave(player: any)
		gone[player] = true
	end

	-- Seconds since 1970 in the world's time.
	function clock.date(): number
		return started + now()
	end

	function clock.tick(): number
		return started + read() - LONG_AGO
	end

	-- `run` at the end of this point of the frame. `what` names it when it goes too deep.
	function clock.defer(run: () -> (), limit: number?, what: string?)
		local level = depth + 1
		if level > (limit or SIGNAL_DEPTH) then
			report(`Maximum event re-entrancy depth exceeded for {what or "a signal"}`, debug.traceback())
			return
		end
		table.insert(deferred, { run = run, depth = level, owner = owner() })
	end

	-- `run` after `seconds`. A quiet one does not count as something that can still happen.
	function clock.after(seconds: number, quiet: boolean, run: () -> ()): () -> ()
		local timer = schedule(modern, seconds, create(run), function() end, quiet)
		return function()
			timer.dead = true
		end
	end

	-- Says what the running thread is about to wait for.
	function clock.sleeps(reason: string)
		reasons[own(coroutine.running())] = reason
	end

	-- RunService runs its signals at the points it names, and counts who listens.
	function clock.set_points(given: { [string]: () -> () }, count: () -> (number, number))
		points = given
		watchers = count
	end

	-- What the sleeping threads wait for, for the message of a test that is stuck.
	function clock.waiting(): { string }
		local list = {}
		for thread, reason in reasons do
			if coroutine.status(thread) == "suspended" and (lent[thread] or not is_over(owners[thread])) then
				table.insert(list, reason)
			end
		end
		table.sort(list)
		return list
	end

	-- Lets the world run until `done`, or `seconds` of its time have passed ("late"), or nothing is left that could
	-- change anything ("stuck"). Where only connections to the frame are left, any of them may still be counting
	-- frames, so it goes on to the end and says "stuck" there if that was all.
	function clock.wait_for(done: () -> boolean, seconds: number): string
		local limit = frame + math.floor(seconds / FRAME + 1e-6)
		flush()
		while not done() do
			local connections, sleepers = watchers()
			local due, old = first_due(modern), first_due(legacy)
			local target: number? = nil
			if connections > 0 or sleepers > 0 then
				target = frame + 1
			else
				if due then
					target = frame_of(due)
				end
				if old then
					target = math.min(target or math.huge, frame_of(old))
				end
			end
			if target == nil then
				return "stuck"
			elseif target > limit then
				frame = math.max(frame, limit)
				return if due == nil and old == nil and sleepers == 0 then "stuck" else "late"
			end
			step(target)
		end
		return "done"
	end

	return clock
end
