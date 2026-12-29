-- `jest.useFakeTimers` and its family: time that stands still until a test moves it. `make(host)` changes the
-- functions of `host.env` that tell the time or wait, and gives those of `jest`.
-- As on Roblox, `task.spawn`, `task.defer`, `wait`, `spawn` and the signals of RunService stay real, and what a program
-- kept in a local when it was loaded, `local wait = task.wait`, is faked too. Times are in milliseconds.
type Timer = { time: number, run: any, args: any }

-- Upstream Jest stops there as well. On Roblox a timer that sets itself again goes on for ever.
local TOO_MANY = 100000

local function make(host: any)
	local env = host.env
	local real = { task = env.task, delay = env.delay, tick = env.tick, time = env.time, os = env.os, DateTime = env.DateTime }
	local is_fake = false
	-- By time, and in one moment by the order they were set.
	local timers: { Timer } = {}
	local now = 0 -- milliseconds
	local system = 0 -- seconds since 1970
	local frame = 0

	local function start(seconds: any, run: any, ...: any): Timer
		if type(seconds) ~= "number" and seconds ~= nil then
			error(`the time to wait must be a number, not {host.typeof(seconds)}`, 3)
		end
		local length = seconds or 0
		if length == 0 and frame == 0 then
			env.warn("Undefined behavior with a delay of 0 seconds and no engine frame time set.")
		end
		local timer = { time = now + frame / 1000 + length * 1000, run = run, args = table.pack(...) }
		local at = #timers + 1
		while at > 1 and timers[at - 1].time > timer.time do
			at -= 1
		end
		table.insert(timers, at, timer)
		return timer
	end

	local function move_to(time: number)
		if time > now then
			local target = if frame > 0 then math.floor(time / frame) * frame else time
			system += (target - now) / 1000
			now = target
		end
	end

	local function fire(timer: Timer)
		if type(timer.run) == "thread" then
			real.task.spawn(timer.run, table.unpack(timer.args, 1, timer.args.n))
		else
			timer.run(table.unpack(timer.args, 1, timer.args.n))
		end
	end

	-- Runs the timers that `is_due` takes, the first one first, those they set themselves included.
	local function run_while(is_due: (Timer) -> boolean, before: (Timer) -> ())
		local count = 0
		while timers[1] and is_due(timers[1]) do
			count += 1
			if count > TOO_MANY then
				error(`Aborting after running {TOO_MANY} timers, assuming an infinite loop!`, 0)
			end
			local timer = table.remove(timers, 1) :: Timer
			before(timer)
			fire(timer)
		end
	end

	-- What the program sees.

	local function either(name: string, fake: (...any) -> ...any): (...any) -> ...any
		local library, key = string.match(name, "^(%w+)%.(%w+)$")
		local original = if library then real[library][key] else real[name]
		return function(...)
			if is_fake then
				return fake(...)
			end
			return original(...)
		end
	end
	local function changed(original: any, own: any): any
		return table.freeze(setmetatable(own, { __index = original }) :: any)
	end
	local function set(seconds: any, run: any, ...: any): any
		return start(seconds, run, ...)
	end
	local function seconds_now(): number
		return now / 1000
	end

	env.delay = either("delay", set)
	env.tick = either("tick", function()
		return system
	end)
	env.time = either("time", seconds_now)
	env.task = changed(real.task, {
		delay = either("task.delay", set),
		cancel = either("task.cancel", function(timer)
			-- A thread that waits by the real clock is not cancelled: on Roblox it is not either.
			local at = table.find(timers, timer)
			if at then
				table.remove(timers, at)
			end
		end),
		wait = either("task.wait", function(seconds)
			local thread, began = coroutine.running(), now
			start(seconds, function()
				real.task.spawn(thread, (now - began) / 1000)
			end)
			return coroutine.yield()
		end),
	})
	env.os = changed(real.os, {
		clock = either("os.clock", seconds_now),
		time = either("os.time", function(date)
			-- With a date, Jest on Roblox gives how long ago that was.
			return if type(date) == "table" then system - real.os.time(date) else system
		end),
	})
	env.DateTime = changed(real.DateTime, {
		now = either("DateTime.now", function()
			return real.DateTime.fromUnixTimestamp(system)
		end),
	})

	-- What the spec calls.

	local jest: { [string]: any } = {}

	function jest.useFakeTimers()
		if not is_fake then
			is_fake = true
			table.clear(timers)
			now, frame = 0, 0
			system = real.DateTime.now().UnixTimestamp
		end
	end
	function jest.useRealTimers()
		is_fake = false
	end
	function jest.getRealSystemTime()
		return real.DateTime.now()
	end
	function jest.clearAllTimers()
		if is_fake then
			table.clear(timers)
		end
	end

	-- Those that only make sense with fake timers.
	local faked = {}
	function faked.runAllTimers()
		run_while(function()
			return true
		end, function(timer)
			move_to(timer.time + frame)
		end)
	end
	function faked.runOnlyPendingTimers()
		local pending = table.clone(timers)
		for _, timer in pending do
			local at = table.find(timers, timer)
			-- Not one that an earlier one has cancelled.
			if at then
				table.remove(timers, at)
				move_to(timer.time + frame)
				fire(timer)
			end
		end
	end
	function faked.advanceTimersByTime(length: number)
		local target = now + length
		if frame > 0 then
			target = (math.floor(target / frame) + 1) * frame
		end
		run_while(function(timer)
			return timer.time <= target
		end, function(timer)
			move_to(timer.time + frame)
		end)
		move_to(target)
	end
	function faked.advanceTimersToNextTimer(steps: number?)
		for _ = 1, steps or 1 do
			local first = timers[1]
			if not first then
				return
			end
			move_to(if frame > 0 then math.floor(first.time / frame + 1) * frame else first.time)
			run_while(function(timer)
				return timer.time <= now
			end, function() end)
		end
	end
	function faked.getTimerCount(): number
		return #timers
	end
	function faked.setSystemTime(time: any)
		if time == nil then
			time = real.DateTime.now()
		end
		system = if host.typeof(time) == "DateTime" then time.UnixTimestamp else time
	end
	function faked.setEngineFrameTime(length: number)
		if length < 0 then
			error("Frame Time should be greater than 0", 0)
		end
		frame = length
	end
	function faked.getEngineFrameTime(): number
		return frame
	end
	function faked.runAllTicks()
		error("jest.runAllTicks is not implemented, as in Jest on Roblox", 0)
	end
	for name, run in faked do
		jest[name] = function(...)
			if not is_fake then
				error(
					"A function to advance timers was called but the timers API is not mocked with fake timers. "
						.. "Call `jest.useFakeTimers()` in this test.",
					0
				)
			end
			return run(...)
		end
	end

	return {
		jest = jest,
		-- For the message of a test that is stuck.
		waiting = function(): { string }
			return if is_fake and #timers > 0
				then { `{#timers} fake timer{if #timers == 1 then "" else "s"}, which jest.advanceTimersByTime and the like run` }
				else {}
		end,
	}
end

return { make = make }
