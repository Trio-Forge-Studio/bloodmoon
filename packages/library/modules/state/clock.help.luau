-- A `task` with a clock of its own: time moves only in `pass(seconds)`. What is due at the same moment runs in the order it was asked for.
-- `errors` has what a coroutine threw that nobody waits for.
return function(): any
	local now, order = 0, 0
	local due: { any } = {}
	local errors: { string } = {}
	local clock = { errors = errors }

	local function go(thread: thread, ...: any)
		local ok, err = coroutine.resume(thread, ...)
		if not ok then
			table.insert(errors, tostring(err))
		end
	end
	local function toThread(work: any): thread
		return if type(work) == "thread" then work else coroutine.create(work)
	end
	local function add(seconds: number, thread: thread, ...: any)
		order += 1
		table.insert(due, { at = now + math.max(seconds, 0), order = order, thread = thread, given = table.pack(...) })
	end

	function clock.spawn(work: any, ...: any): thread
		local thread = toThread(work)
		go(thread, ...)
		return thread
	end
	function clock.defer(work: any, ...: any): thread
		local thread = toThread(work)
		add(0, thread, ...)
		return thread
	end
	function clock.delay(seconds: number?, work: any, ...: any): thread
		local thread = toThread(work)
		add(seconds or 0, thread, ...)
		return thread
	end
	function clock.wait(seconds: number?): number
		add(seconds or 0, coroutine.running(), seconds or 0)
		return coroutine.yield()
	end
	function clock.cancel(thread: thread)
		if coroutine.status(thread) == "running" or coroutine.status(thread) == "normal" then
			error("cannot cancel thread", 2)
		end
		coroutine.close(thread)
	end
	function clock.now(): number
		return now
	end
	function clock.pass(seconds: number)
		local last = now + seconds
		while true do
			local first
			for i, one in due do
				if one.at <= last and (not first or one.at < due[first].at or one.at == due[first].at and one.order < due[first].order) then
					first = i
				end
			end
			if not first then
				break
			end
			local one = table.remove(due, first) :: any
			now = math.max(now, one.at)
			if coroutine.status(one.thread) == "suspended" then
				go(one.thread, table.unpack(one.given, 1, one.given.n))
			end
		end
		now = last
	end
	return clock
end
