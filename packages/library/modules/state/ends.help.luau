-- Random scopes, ended at a random moment, against a plain model of what their end does:
--   the body first; then what was begun in the scope, the last first. A cleanup begins when all that was begun after it is through, and what
--   was begun before a cleanup waits for it. Scopes and coroutines next to each other end side by side. Five seconds after the outermost end
--   began, all that has not begun begins at once. Nothing runs twice, and nothing goes on after the end that did not ask to.
-- `core`: the module to test, which has to use `task`, a clock of `clock.help.luau`. Gives how many scopes it ended, or raises with the seed.
local MOST = 5

return function(core: any, task: any, from: number, to: number): number
	local scopes = 0

	local function play(seed: number)
		local random = seed * 7919 + 13
		local function draw(n: number): number
			random = (random * 1103515245 + 12345) % 2147483648
			return random // 65536 % n + 1
		end
		local function check(ok: any, text: string)
			if not ok then
				error(`seed {seed}: {text}`, 0)
			end
		end

		-- What there is to end. `log` has what happened to each, `begun` and `over`.
		local all, turn = {}, 0
		local function newItem(kind: string, scope: any?): any
			local item = { kind = kind, id = #all + 1, scope = scope, items = {}, times = 0 }
			table.insert(all, item)
			return item
		end
		local function begins(item: any)
			turn += 1
			item.times += 1
			item.begun, item.turn = task.now(), turn
		end
		-- Mostly short, sometimes past the five seconds. In sixteenths, so that sums are exact.
		local function length(): number
			local kind = draw(10)
			return if kind <= 5 then 0 elseif kind <= 9 then draw(24) / 16 else 4 + draw(48) / 16
		end

		local reports, expected = {}, {}
		core.report = function(err: any, scope: any, trace: any)
			table.insert(reports, { err = tostring(err), scope = scope, trace = trace })
		end

		-- A coroutine with a `stop` of its own, as a program has: woken at its wait, or marked while it runs.
		local function program(item: any)
			local thread, isWaiting, isStopped = coroutine.running(), false, false
			core.onStop(function()
				begins(item)
				isStopped = true
				if isWaiting then
					task.spawn(thread)
				end
			end)
			return function()
				if not isStopped then
					isWaiting = true
					coroutine.yield()
					isWaiting = false
				end
				-- Its `finally`.
				if item.gives then
					local ok, err = pcall(core.cleanup, function()
						begins(item.gives)
						item.gives.over = task.now()
					end)
					check(not ok and string.find(tostring(err), "has ended"), `{item.id}: a cleanup after the end is an error: {err}`)
				end
				if item.length > 0 then
					task.wait(item.length)
				end
				item.over = task.now()
			end
		end

		local ender: any = nil -- the coroutine that ends the outermost scope itself
		local top: any = nil
		local ended, ending = false, nil
		local function endTop()
			ended = true
			ending = core.endNode(top.node)
		end

		local function plain(item: any)
			while true do
				task.wait(0.25)
				item.ran = task.now()
				if ender == item and task.now() >= 1 and not ended then
					endTop()
				end
			end
		end

		local function fill(scope: any, level: number)
			scope.node = core.current()
			scope.isProgram = draw(3) == 1
			scope.length = if scope.isProgram then length() else 0
			local wait = if scope.isProgram then program(scope) else nil
			for _ = 1, draw(5) - 1 do
				local kind = draw(if level > 0 then 5 else 3)
				if kind <= 2 then
					local item = newItem("cleanup", scope)
					item.length, item.fails = length(), draw(6) == 1
					table.insert(scope.items, item)
					core.cleanup(function()
						begins(item)
						check(core.current() == nil, `{item.id}: a cleanup has no scope`)
						if item.length > 0 then
							task.wait(item.length)
						end
						item.over = task.now()
						if item.fails then
							expected[`on purpose {item.id}.`] = scope.node
							error(`on purpose {item.id}.`, 0)
						end
					end)
				elseif kind == 3 then
					local item = newItem(if draw(2) == 1 then "program" else "plain", scope)
					item.length = if item.kind == "program" then length() else 0
					if item.kind == "program" and draw(3) == 1 then
						item.gives = newItem("given", scope)
					end
					table.insert(scope.items, item)
					if item.kind == "plain" and draw(3) == 1 then
						ender = ender or item
					end
					core.spawn(function()
						if item.kind == "program" then
							program(item)()
						else
							plain(item)
						end
					end)
				else
					local item = newItem("scope", scope)
					table.insert(scope.items, item)
					core.scopeIn(scope.node, nil, function()
						fill(item, level - 1)
					end, `scope {item.id}`)
				end
			end
			scopes += 1
			if wait then
				wait()
			elseif draw(2) == 1 then
				plain(scope)
			end
		end

		top = newItem("scope")
		core.scope(function()
			fill(top, 3)
		end, "top", true)
		task.pass(if ender then 1 else draw(8) / 8)
		if not ended then
			endTop()
		end
		local start = task.now()
		if draw(2) == 1 then
			check(core.endNode(top.node) == ending, "a second end gives the first one")
		end
		-- Somebody waits for it.
		local waited
		task.spawn(function()
			core.waitFor(ending)
			waited = task.now()
		end)

		-- The model: when each begins and is through.
		local limit = start + MOST
		local wanted = {}
		local stopped = {} -- the coroutines without a `stop`: when they are stopped
		local function finish(scope: any, at: number): number
			local now = at
			if scope.isProgram then
				wanted[scope] = at
				now = at + scope.length
			else
				stopped[scope] = at
			end
			local over, wasCleanup = now, false -- when all that was begun later is through; what is side by side begins at `now`
			for i = #scope.items, 1, -1 do
				local item = scope.items[i]
				if item.kind == "cleanup" then
					now = math.min(over, math.max(limit, at))
					wanted[item] = now
					over = math.max(over, now + item.length)
					wasCleanup = true
				else
					if wasCleanup then
						now, wasCleanup = math.min(over, math.max(limit, at)), false
					end
					now = math.min(now, math.max(limit, at))
					local through = now
					if item.kind == "scope" then
						through = finish(item, now)
					elseif item.kind == "program" then
						wanted[item] = now
						through = now + item.length
						if item.gives then
							wanted[item.gives] = now
						end
					else
						stopped[item] = now
					end
					over = math.max(over, through)
				end
			end
			return over
		end
		local over = finish(top, start)
		check(over ~= start or core.done(ending), "nothing waits, so all is through at once")
		task.pass(MOST * 40)

		for item, at in wanted do
			check(item.times == 1, `{item.kind} {item.id} of scope {item.scope and item.scope.id} ended {item.times} times`)
			check(item.begun == at, `{item.kind} {item.id} of scope {item.scope and item.scope.id} began to end at {item.begun - start}, and not at {at - start}`)
		end
		for item, at in stopped do
			check((item.ran or 0) <= at, `the coroutine {item.id} still ran {item.ran and item.ran - at} seconds after it was to stop`)
		end
		-- At the same moment, the last begun first.
		for _, scope in all do
			local last = 0
			for i = #scope.items, 1, -1 do
				local item = scope.items[i]
				local before = scope.items[i + 1]
				if wanted[item] and before and wanted[before] == wanted[item] then
					check(item.turn > last, `{item.kind} {item.id} ended before {before.id}, which was begun after it`)
				end
				last = item.turn or last
			end
		end
		check(core.done(ending), "the end comes to its end")
		check(waited == math.min(over, limit), `waitFor came back after {waited and waited - start}, and not after {math.min(over, limit) - start}`)
		local late = 0
		for _, one in reports do
			if expected[one.err] then
				check(one.scope == expected[one.err], `{one.err} came to another scope`)
				expected[one.err] = nil
			else
				check(string.find(one.err, "seconds", 1, true) and over >= limit, `reported: {one.err}`)
				late += 1
			end
		end
		check(next(expected) == nil, `not reported: {next(expected)}`)
		check(if late > 0 then over >= limit else over <= limit, `the end took {over - start} seconds, and {late} reports say so`)
		check(#task.errors == 0, `thrown and not reported: {task.errors[1]}`)
	end

	for seed = from, to do
		play(seed)
	end
	return scopes
end
