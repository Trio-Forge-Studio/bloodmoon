-- `coroutine` for a program under test. The machine's own may put a text of its own in the place of what was
-- thrown, and a thread that `task.spawn` runs has nobody who could be given the error.
-- `report(thrown, trace)` gets the errors of threads that nobody resumed with `coroutine.resume`.
return function(report: (any, string) -> ())
	-- What each thread that failed has thrown.
	local wrongs: { [thread]: { value: any, trace: string } } = setmetatable({}, { __mode = "k" }) :: any
	-- The threads that run because `resume` below was called: it gets their error.
	local is_resumed: { [thread]: boolean } = setmetatable({}, { __mode = "k" }) :: any

	local library = table.clone(coroutine) :: any

	local function ended(ok: boolean, ...): ...any
		if ok then
			return ...
		end
		local thread = coroutine.running()
		if is_resumed[thread] then
			error(wrongs[thread].value, 0)
		end
		report(wrongs[thread].value, wrongs[thread].trace)
		return
	end

	function library.create(work: any): thread
		if type(work) ~= "function" then
			error(`invalid argument #1 to 'create' (function expected, got {if work == nil then "nil" else type(work)})`, 2)
		end
		return coroutine.create(function(...)
			return ended(xpcall(work, function(thrown)
				wrongs[coroutine.running()] = { value = thrown, trace = debug.traceback(nil, 2) }
			end, ...))
		end)
	end

	local function resumed(thread: thread, ok: boolean, ...): ...any
		is_resumed[thread] = nil
		local wrong = wrongs[thread]
		if not ok and wrong then
			return false, wrong.value
		end
		return ok, ...
	end

	function library.resume(thread: thread, ...): ...any
		if type(thread) == "thread" then
			local status = coroutine.status(thread)
			if status ~= "suspended" then
				return false, `cannot resume {status} coroutine`
			end
			is_resumed[thread] = true
		end
		return resumed(thread, coroutine.resume(thread, ...))
	end

	local function unwrapped(ok: boolean, ...): ...any
		if not ok then
			local thrown = ...
			-- As Luau does: a text gets the place where the function was called.
			error(thrown, if type(thrown) == "string" then 3 else 0)
		end
		return ...
	end

	function library.wrap(work: any): (...any) -> ...any
		local thread = library.create(work)
		return function(...)
			-- In a local, as a call in the place of `return` would lose the caller's line.
			local answers = table.pack(unwrapped(library.resume(thread, ...)))
			return table.unpack(answers, 1, answers.n)
		end
	end

	function library.close(thread: thread): (boolean, any)
		local ok, thrown = coroutine.close(thread)
		local wrong = wrongs[thread]
		if wrong then
			wrongs[thread] = nil
			return false, wrong.value
		end
		return ok, thrown
	end

	return table.freeze(library)
end
