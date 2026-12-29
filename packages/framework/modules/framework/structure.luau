-- The source of what a game is made of: services with their start and their end, what belongs to a player or to a character, `on` and
-- `every`. As every module of the library it only declares functions: a game gets those it uses, and those they call. After a change, run
-- `node packages/library/write.mjs`.
--
-- Everything that is begun lies in a scope of `bloodmoon/state`, which ends it. This module makes no scopes of its own kind.
--
-- A body, here `run`, is a plain function or a program. The compiler says which: `isProgram`, always the last argument, is left out for a plain
-- function. A program gives `failure, value`, and what a plain function gives is its value. Nothing here goes by what the value looks like.
--
-- A service is a table that the compiler makes, the same for everybody who imports it:
--   name          what messages call it
--   needs         a function that gives the services it uses, or nil. Asked at the start, as all files are loaded by then
--   body          what makes it, and `isProgram`. Its value is what others get
--   isService     true, to tell it from other tables
-- A session is one run of a game: the real one, or that of a test. The real one is `core.session` once `start` was called, for tools and tests,
-- and has the module of programs it works with as `effect`. It has an entry for each of its services:
--   state         "waits", "starting", "started", "failed" or "ended"
--   by            who asked for it first, for messages
--   needs         the entries it needs, and `neededBy` the other way
--   left          how many of these have not started
--   problem       `err` and `trace` of what stopped its body at the start, when something did
--   later         what it registered while it started, which begins when its body is done
--   isThrough     its scope has ended, or five seconds went by. It is over when nothing of `closing` is left either
--   closing       how many of its `leaving` have not run to their end. It holds the service, and so what that needs, from the beginning
-- A record is what a session knows of a player: `node`, the scope that ends when they leave, and what is to run after that.
local core = require(script.Parent.Parent.state)
local effect = require(script.Parent.effect)

---- Bodies.

-- For a scope in which something is begun later.
local function empty()
end

-- Runs a program in the scope of this coroutine. Nobody is left who could answer a failure, but one that was stopped has done nothing wrong.
local function perform(run: any, ...: any)
	local failure = run(...)
	if failure ~= nil and not (core.current() and core.hasEnded(core.current())) then
		error(`failed with {failure._tag}, and nobody answered it`, 0)
	end
end

-- The scope of the code that calls, for `what`, which has to belong to somebody.
local function scopeHere(what: string, mayHaveEnded: boolean?): any
	local scope = core.current()
	if not scope then
		error(`{what} belongs to nothing here: nobody would ever end it`, 3)
	elseif core.hasEnded(scope) and not mayHaveEnded then
		error(`{what} in a scope that has ended`, 3)
	elseif scope.isListener then
		error(`{what} belongs to nothing here: a plain function that is called again and again cannot keep it`, 3)
	end
	return scope
end

-- The first value that `scope` or one around it has under `key`.
local function around(scope: any, key: string): any
	while scope and scope[key] == nil do
		scope = scope.parent
	end
	return scope and scope[key]
end

local function sessionHere(what: string): any
	local session = around(core.current(), "session")
	if not session then
		error(`{what} works only inside a service or a test`, 3)
	end
	return session
end

-- Runs a program in this coroutine, in a scope of its own that ends with it. So what a handler begins does not pile up from call to call.
local function within(parent: any, run: any, ...: any)
	local scope = core.scopeIn(parent, nil, empty, parent.name)
	if scope then
		core.runIn(scope, perform, run, ...)
		core.waitFor(core.endNode(scope))
	end
end

-- Runs `run` when the body of the service around it is done, or at once when no service is starting. What a service registers begins only
-- then: nobody is called before everything is there.
local function begins(run: () -> ())
	local scope = scopeHere("what begins here")
	local entry = around(scope, "entry")
	if entry and entry.state == "starting" then
		table.insert(entry.later, { scope = scope, run = run })
	else
		run()
	end
end

---- The pieces of a scope.

-- Runs `run` when the scope around it ends. A program there may begin things of its own, which end with it.
local function cleanup(run: any, isProgram: boolean?)
	local owner = scopeHere("a cleanup")
	if not isProgram then
		core.cleanup(run)
		return
	end
	core.cleanup(function()
		local _, scope = core.scope(empty, owner.name, true)
		scope.session = around(owner, "session")
		core.runIn(scope, perform, run)
		core.waitFor(core.endNode(scope))
	end)
end

-- Calls `run` each time `signal` fires. It can be anything with a `Connect` that gives something with a `Disconnect`. A program has a scope of
-- its own for each call. A plain function has none, which makes the call ten times cheaper, so it cannot keep anything.
local function on(signal: any, run: any, isProgram: boolean?)
	local parent = scopeHere("a listener")
	core.scopeIn(parent, nil, function()
		local scope = core.current()
		local hasEnded = false
		local connection: any = nil
		core.cleanup(function()
			hasEnded = true
			if connection then
				connection:Disconnect()
			end
		end)
		begins(function()
			scope.isListener = true
			local made = signal:Connect(if isProgram then function(...)
				within(scope, run, ...)
			end else function(...)
				core.runIn(scope, run, ...)
			end)
			connection = made
			-- One that calls at once can have ended the scope before there was something to disconnect.
			if hasEnded then
				made:Disconnect()
			end
		end)
	end, parent.name)
end

-- Calls `run` every `seconds`, for the first time after `seconds`. A turn whose time comes while the last one still works is left out. An
-- error is reported, and the next turn comes all the same.
local function every(seconds: number, run: any, isProgram: boolean?)
	if type(seconds) ~= "number" or not (seconds >= 0 and seconds < math.huge) then
		error(`every: the seconds are a number from 0, and not {seconds}`, 2)
	end
	local parent = scopeHere("every")
	core.scopeIn(parent, nil, function()
		local scope = core.current()
		local turn: thread? = nil
		begins(function()
			scope.isListener = true
			core.spawn(function()
				local due = os.clock()
				while true do
					due = math.max(due + seconds, os.clock())
					task.wait(due - os.clock())
					if not turn or coroutine.status(turn) == "dead" then
						core.spawn(function()
							turn = coroutine.running()
							if isProgram then
								within(scope, run)
							else
								run()
							end
						end)
					end
				end
			end)
		end)
	end, parent.name)
end

---- Sessions.

-- `by`: who starts its services, for messages. `from`: another session, whose stand-ins it takes over.
local function newSession(by: string, from: any?): any
	local session: any = {
		by = by,
		entries = {},
		-- The same in the order of their start, and those of them that have begun, in the order they did.
		list = {},
		begun = {},
		ready = {},
		standIns = if from then table.clone(from.standIns) else {},
		-- What waits for the end of `leaving` and belongs to no service.
		closing = 0,
	}
	-- `scope` is for the code of a test, and ends first. `home` has the services.
	for _, name in { "scope", "home" } do
		local _, scope = core.scope(empty, by, true)
		scope.session = session
		session[name] = scope
	end
	return session
end

-- What stands in for a service in this session: some of its functions, or a function that gets the real one and gives them.
local function standIn(service: any, parts: any)
	local session = sessionHere("standIn")
	local entry = session.entries[service]
	if entry then
		error(`standIn: {service.name} was started already, by {entry.by}. Write standIn before that`, 2)
	end
	session.standIns[service] = parts
end

-- What others get from a service with a stand-in. A part that neither has raises when it is called, not when it is looked at.
local function standInValue(name: string, parts: any, real: any): any
	return setmetatable(table.clone(parts), {
		__index = function(_, key)
			if real ~= nil then
				return real[key]
			end
			return function()
				error(`{name}.{tostring(key)} is called, and the stand-in of {name} does not have it`, 2)
			end
		end,
	})
end

---- The start.

local function link(entry: any, needed: any)
	if not entry.hasNeed[needed] then
		entry.hasNeed[needed] = true
		table.insert(entry.needs, needed)
		table.insert(needed.neededBy, entry)
	end
end

-- `Shop needs Saves, Saves needs Shop`.
local function circleText(circle: { any }): string
	local parts = {}
	for i, entry in circle do
		table.insert(parts, `{entry.name} needs {circle[i % #circle + 1].name}`)
	end
	return `these services wait for each other: {table.concat(parts, ", ")}`
end

-- Why the one that needs `needed`, which did not start, does not start either.
local function because(needed: any): string
	local text = `it needs {needed.name}, which did not start`
	return if needed.problem then `{text}: {needed.problem.err}` else text
end

-- Gives up on a service, and on those that need it and have not begun.
local function fail(entry: any, why: string)
	local all = { { entry = entry, why = why } }
	local at = 1
	while all[at] do
		local failed = all[at].entry
		at += 1
		if failed.state == "failed" then
			continue
		end
		failed.state, failed.why = "failed", all[at - 1].why
		for _, other in failed.neededBy do
			if other.state == "waits" then
				table.insert(all, { entry = other, why = because(failed) })
			end
		end
		-- Whoever waits for it raises this. Else it is said here, once, but for the first one, of which the caller has told.
		if at > 2 and #failed.waiters == 0 then
			core.report(`{failed.name} was not started: {failed.why}`, failed.session.home)
		end
		for _, thread in failed.waiters do
			effect.wake(thread)
		end
	end
end

-- The entry of a service, with those of all it needs. They come into `session.list` before it.
local function prepare(session: any, service: any, by: string, open: { any }): any
	local entry = session.entries[service]
	if entry then
		return entry
	end
	entry = {
		service = service, session = session, name = service.name, by = by, state = "waits",
		needs = {}, hasNeed = {}, neededBy = {}, left = 0, later = {}, waiters = {}, closing = 0,
	}
	session.entries[service] = entry
	table.insert(open, entry)
	local parts = session.standIns[service]
	local isReplaced = type(parts) == "table"
	local needs = if service.needs and not isReplaced then service.needs() else {}
	for _, other in needs do
		local needed = prepare(session, other, entry.name, open)
		link(entry, needed)
		local at = table.find(open, needed)
		if at then
			local circle = table.move(open, at, #open, 1, {})
			local text = circleText(circle)
			local isNew = false
			for _, one in circle do
				if one.state == "waits" then
					one.state, one.why, isNew = "failed", text, true
				end
			end
			if isNew then
				core.report(text, session.home)
			end
		end
	end
	table.remove(open)
	table.insert(session.list, entry)
	return entry
end

-- Its body is done: what it registered begins, and those that waited for it go on.
local function started(entry: any, value: any)
	local parts = entry.session.standIns[entry.service]
	entry.value = if parts == nil then value
		elseif type(parts) == "table" then standInValue(entry.name, parts, nil)
		else standInValue(entry.name, parts(value), value)
	entry.state = "started"
	for _, one in entry.later do
		core.runIn(one.scope, one.run)
	end
	entry.later = {}
	for _, thread in entry.waiters do
		effect.wake(thread)
	end
	entry.waiters = {}
	for _, other in entry.neededBy do
		if other.state == "waits" and other.isLaunched then
			other.left -= 1
			if other.left == 0 then
				table.insert(entry.session.ready, other)
			end
		end
	end
end

local function caught(err: any): any
	return { err = err, trace = debug.traceback(nil, 2) }
end

-- Begins the services that wait for nothing any more, until there are none.
local function drain(session: any)
	if session.isDraining then
		return
	end
	session.isDraining = true
	while session.ready[1] do
		local entry = table.remove(session.ready, 1) :: any
		if entry.state ~= "waits" then
			continue
		end
		entry.state = "starting"
		table.insert(session.begun, entry)
		core.scopeIn(session.home, nil, function()
			local scope = core.current()
			scope.entry, entry.scope = entry, scope
			local ok, first, second = true, nil, nil
			if type(session.standIns[entry.service]) ~= "table" then
				ok, first, second = xpcall(entry.service.body, caught)
			end
			local hasEnded = entry.state ~= "starting"
			local problem = if not ok then first
				elseif entry.service.isProgram and first ~= nil and not hasEnded then { err = `failed with {first._tag}, and nobody answered it` }
				else nil
			if not hasEnded and not problem then
				ok, first = xpcall(started, caught, entry, if entry.service.isProgram then second else first)
				problem = if ok then nil else first
			end
			if problem then
				core.report(`{entry.name}: {problem.err}`, scope, problem.trace)
				if not hasEnded then
					entry.problem = problem
					core.endNode(scope)
					fail(entry, "it stopped with an error")
				end
			end
			drain(session)
		end, entry.name)
	end
	session.isDraining = false
end

-- Lets those begin that `prepare` has made.
local function launch(session: any)
	for _, entry in session.list do
		if entry.isLaunched then
			continue
		end
		entry.isLaunched = true
		if entry.state ~= "waits" then
			continue
		end
		for _, needed in entry.needs do
			if needed.state == "failed" then
				fail(entry, because(needed))
				if #entry.waiters == 0 then
					core.report(`{entry.name} was not started: {entry.why}`, session.home)
				end
				break
			elseif needed.state ~= "started" then
				entry.left += 1
			end
		end
		if entry.state == "waits" and entry.left == 0 then
			table.insert(session.ready, entry)
		end
	end
	drain(session)
end

-- The way from `entry` to `goal` over services that have not started, or nil.
local function wayTo(entry: any, goal: any, seen: { [any]: boolean }): { any }?
	if entry == goal then
		return { entry }
	elseif seen[entry] or entry.state == "started" then
		return nil
	end
	seen[entry] = true
	for _, needed in entry.needs do
		local way = wayTo(needed, goal, seen)
		if way then
			table.insert(way, 1, entry)
			return way
		end
	end
	return nil
end

-- What `yield* Shop` gives, as a program does: the value of a service in this session. It starts the service when nobody has, with all it
-- needs, and waits for it. In the body of a service that names what it needs, nothing is left to wait for.
local function need(service: any): (any, any)
	local session = sessionHere(service.name)
	local by = around(core.current(), "entry")
	if session.isEnding and not session.entries[service] then
		error(`{service.name} is asked for while everything ends`, 2)
	end
	local entry = prepare(session, service, if by then by.name else session.by, {})
	if by and by.state == "starting" then
		local way = wayTo(entry, by, {})
		if way then
			table.insert(way, 1, table.remove(way))
			error(circleText(way), 2)
		end
		link(by, entry)
	end
	launch(session)
	while entry.state == "waits" or entry.state == "starting" do
		local thread = coroutine.running()
		table.insert(entry.waiters, thread)
		local failure = effect.suspend()
		if failure ~= nil then
			-- Else a later `wake` from this list would end another wait of this thread.
			table.remove(entry.waiters, table.find(entry.waiters, thread))
			return failure
		end
	end
	if entry.state == "failed" then
		error(`{entry.name} was not started: {entry.why}`, 2)
	elseif entry.state == "ended" then
		error(`{entry.name} has ended`, 2)
	end
	return nil, entry.value
end

-- A service, as the compiler makes it from its class. It is a program too: `yield* Shop` runs `run`.
local function Service(name: string, needs: (() -> { any })?, body: any, isProgram: boolean?): any
	local service: any = { name = name, needs = needs, body = body, isProgram = isProgram, isService = true }
	function service.run()
		return need(service)
	end
	return service
end

-- Who waits for whom, or nil when everything has started.
local function waitingText(session: any): string?
	local lines = {}
	for _, entry in session.list do
		if entry.state == "starting" then
			local names = {}
			for _, needed in entry.needs do
				if needed.state == "waits" or needed.state == "starting" then
					table.insert(names, needed.name)
				end
			end
			table.insert(lines, if #names > 0 then `{entry.name} waits for {table.concat(names, ", ")}` else `{entry.name} is still in its own body`)
		elseif entry.state == "waits" then
			local names = {}
			for _, needed in entry.needs do
				if needed.state ~= "started" then
					table.insert(names, needed.name)
				end
			end
			table.insert(lines, `{entry.name} waits for {table.concat(names, ", ")}`)
		end
	end
	return if #lines > 0 then table.concat(lines, "\n") else nil
end

---- The end.

-- Whether nobody needs a service any more. In a hurry, one that has begun to end is enough, but not while it still closes something.
local function canEnd(entry: any): boolean
	for _, other in entry.neededBy do
		if other.scope and not other.isOver and not (entry.session.isHurried and other.state == "ended" and other.closing == 0) then
			return false
		end
	end
	return true
end

-- Ends the services whose turn it is, those before what they need. Called again whenever one of them is through.
local function endMore(session: any)
	if not session.isEnding or session.isAtEnd or session.isOver then
		return
	end
	session.isAtEnd = true
	local isAll, isAgain = true, true
	while isAgain do
		isAll, isAgain = true, false
		for i = #session.begun, 1, -1 do
			local entry = session.begun[i]
			if entry.state ~= "ended" and canEnd(entry) then
				-- Those who waited for one that failed were woken when it did.
				local hasFailed = entry.state == "failed"
				-- Before they are woken, else they would wait again.
				entry.state = "ended"
				if not hasFailed then
					for _, thread in entry.waiters do
						effect.wake(thread)
					end
				end
				local ending = core.endNode(entry.scope)
				if core.done(ending) then
					entry.isThrough = true
				else
					task.spawn(function()
						core.waitFor(ending)
						entry.isThrough = true
						endMore(session)
					end)
				end
			end
			if entry.isThrough and entry.closing == 0 and not entry.isOver then
				entry.isOver, isAgain = true, true
			end
			isAll = isAll and entry.isOver == true
		end
	end
	session.isAtEnd = false
	if isAll and session.closing == 0 then
		session.isOver = true
		core.endNode(session.home)
		for _, thread in session.enders do
			effect.wake(thread)
		end
	end
end

-- Ends all that is in a session, and gives back when it is over: first what the code of a test began, then each service after those that
-- need it. After five seconds nobody waits for the others any more, but for what `leaving` still runs.
local function endSession(session: any)
	if session.isOver then
		return
	end
	session.enders = session.enders or {}
	if not session.isEnding then
		session.isEnding = true
		for _, entry in session.list do
			if entry.state == "waits" then
				entry.state = "ended"
				for _, thread in entry.waiters do
					effect.wake(thread)
				end
			end
		end
		-- Not `endMore` before that is through.
		session.isAtEnd = true
		core.waitFor(core.endNode(session.scope))
		session.isAtEnd = false
		endMore(session)
		-- After that, as those that began to end just now have the same five seconds and go first.
		task.delay(5, function()
			session.isHurried = true
			endMore(session)
		end)
	end
	if session.isOver then
		return
	end
	-- Listed once: only the end wakes it, however often its wait is ended before that.
	table.insert(session.enders, coroutine.running())
	while not session.isOver do
		effect.suspend()
	end
end

---- Players.

-- Runs what `leaving` was given, once. Its `owner`, a service or the session, has counted it since then.
local function close(session: any, closer: any)
	if closer.isRun then
		return
	end
	closer.isRun = true
	local owner = closer.owner
	task.spawn(function()
		local ok, first
		if closer.isProgram then
			ok, first = xpcall(perform, caught, closer.run)
		else
			ok, first = xpcall(closer.run, caught)
		end
		if not ok then
			core.report(first.err, session.home, first.trace)
		end
		owner.closing -= 1
		endMore(session)
	end)
end

local function beginFor(handler: any, record: any)
	core.scopeIn(handler.scope, record.node, function()
		core.current().player = record.player
		if handler.isProgram then
			perform(handler.run, record.player)
		else
			handler.run(record.player)
		end
	end, record.player.Name)
end

local function arrive(session: any, player: Player)
	-- The event of one who joins and leaves at once can come after both.
	if session.players[player] or player.Parent == nil then
		return
	end
	local _, node = core.scope(empty, player.Name, true)
	local record = { player = player, node = node, closers = {}, values = {} }
	session.players[player] = record
	table.insert(session.records, record)
	for _, handler in table.clone(session.handlers) do
		beginFor(handler, record)
	end
end

-- First all that belongs to the player ends, then what `leaving` was given runs.
local function leave(session: any, player: Player)
	local record = session.players[player]
	if not record or record.isLeaving then
		return
	end
	record.isLeaving = true
	core.waitFor(core.endNode(record.node))
	record.isOver = true
	session.players[player] = nil
	table.remove(session.records, table.find(session.records, record))
	for i = #record.closers, 1, -1 do
		close(session, record.closers[i])
	end
end

-- One connection for all, as Roblox promises no order between two, and here a service comes after those it needs.
local function watchPlayers(session: any)
	if session.players then
		return
	end
	session.players, session.records, session.handlers = {}, {}, {}
	core.scopeIn(session.home, nil, function()
		local Players = game:GetService("Players")
		local added = Players.PlayerAdded:Connect(function(player)
			arrive(session, player)
		end)
		local removing = Players.PlayerRemoving:Connect(function(player)
			leave(session, player)
		end)
		core.cleanup(function()
			added:Disconnect()
			removing:Disconnect()
			for _, record in table.clone(session.records) do
				core.endNode(record.node)
			end
		end)
		for _, player in Players:GetPlayers() do
			arrive(session, player)
		end
	end, "players")
end

-- Runs `run(player)` for each player, also for those already there. What it begins ends when they leave, or with the scope around it.
local function onPlayer(run: any, isProgram: boolean?)
	local scope = scopeHere("onPlayer")
	local session = sessionHere("onPlayer")
	local handler = { scope = scope, run = run, isProgram = isProgram }
	core.cleanup(function()
		local at = session.handlers and table.find(session.handlers, handler)
		if at then
			table.remove(session.handlers, at)
		end
	end)
	begins(function()
		watchPlayers(session)
		table.insert(session.handlers, handler)
		for _, record in table.clone(session.records) do
			beginFor(handler, record)
		end
	end)
end

-- `run(character, player)` for each character that `player` has, in the piece of that player.
local function characters(player: Player, run: any, isProgram: boolean?)
	local scope = core.current()
	local character: Model? = nil
	local node: any = nil
	local function stop(gone: Model?)
		if gone ~= nil and gone == character then
			local ended = node
			character, node = nil, nil
			if ended then
				core.endNode(ended)
			end
		end
	end
	local function begin(new: Model)
		if new == character then
			return
		end
		stop(character)
		character = new
		core.scopeIn(scope, nil, function()
			node = core.current()
			if isProgram then
				perform(run, new, player)
			else
				run(new, player)
			end
		end, new.Name)
	end
	local added = player.CharacterAdded:Connect(begin)
	local removing = player.CharacterRemoving:Connect(stop)
	core.cleanup(function()
		added:Disconnect()
		removing:Disconnect()
	end)
	if player.Character then
		begin(player.Character)
	end
end

-- Runs `run(character, player)` for each character, also for those already there. What it begins ends with the character. Inside
-- `onPlayer` it is only for that player.
local function onCharacter(run: any, isProgram: boolean?)
	local player = around(scopeHere("onCharacter"), "player")
	if player then
		characters(player, run, isProgram)
	else
		onPlayer(function(each: Player)
			characters(each, run, isProgram)
		end)
	end
end

-- One value for each player, made by `first(player)` when it is first asked for, and forgotten when they have left. `first` cannot wait: whoever
-- asks meanwhile would get another one. It runs in a coroutine to see that, once for each value.
local function perPlayer(first: any): any
	local scope = scopeHere("perPlayer")
	local session = sessionHere("perPlayer")
	watchPlayers(session)
	-- What a record has under this table goes with it.
	local key = {}
	return {
		of = function(player: Player): any
			local record = session.players[player]
			if not record or core.hasEnded(scope) then
				return nil
			end
			local kept = record.values[key]
			if not kept then
				if kept == false then
					error("perPlayer: the function that makes the value asks for it", 2)
				end
				record.values[key] = false
				local thread = coroutine.create(first)
				local ok, value = coroutine.resume(thread, player)
				record.values[key] = nil
				if not ok then
					error(value, 0)
				elseif coroutine.status(thread) ~= "dead" then
					task.cancel(thread)
					error("perPlayer: the function that makes the value cannot wait", 2)
				end
				kept = { value = value }
				record.values[key] = kept
			end
			return kept.value
		end,
	}
end

-- Runs `run` once when all that belongs to `player` has ended, or when the service around it ends before that. Everything waits for it,
-- also the end of the game: for the last save.
local function leaving(player: Player, run: any, isProgram: boolean?)
	local scope = scopeHere("leaving", true)
	local session = sessionHere("leaving")
	watchPlayers(session)
	local record = session.players[player]
	local closer = { run = run, isProgram = isProgram, owner = around(scope, "entry") or session }
	closer.owner.closing += 1
	if not record then
		close(session, closer)
		return
	end
	table.insert(record.closers, closer)
	if record.isLeaving then
		return
	elseif core.hasEnded(scope) then
		close(session, closer)
	else
		core.cleanup(function()
			if not record.isLeaving then
				close(session, closer)
			end
		end)
	end
end

---- Objects with a tag.

-- A tag with attributes that both sides know. `add` sets them first, so whoever hears of the tag finds them there.
local function tag(name: string): any
	return {
		name = name,
		add = function(instance: Instance, attributes: any?)
			for key, value in attributes or {} do
				instance:SetAttribute(key, value)
			end
			instance:AddTag(name)
		end,
	}
end

-- The attributes of an instance as a state object: who reads one follows it, and who sets one sets the attribute.
local function attributesOf(instance: Instance): any
	local attributes
	attributes = core.object(instance:GetAttributes(), { k = "object", f = {} }, function(key, value)
		instance:SetAttribute(key, value)
		-- At once, as the event can come at the end of the frame. Roblox keeps less of some numbers than Luau.
		core.receive(attributes, key, instance:GetAttribute(key))
	end)
	local changed = instance.AttributeChanged:Connect(function(key)
		core.receive(attributes, key, instance:GetAttribute(key))
	end)
	core.cleanup(function()
		changed:Disconnect()
	end)
	return attributes
end

-- What others get from a component: its pieces, and the way to have more of them.
local function components(service: any): any
	local scope = core.current()
	local CollectionService = game:GetService("CollectionService")
	local name = service.tag
	local pieces: { [Instance]: any } = {}
	-- The pieces in the order they began, with `false` for those that ended, `gone` of them.
	local list: { any }, gone = {}, 0
	local isOver = false
	-- Given first, so it runs last.
	core.cleanup(function()
		isOver = true
	end)
	local function check()
		if isOver then
			error(`{service.name} has ended`, 3)
		end
	end

	local function stop(instance: Instance)
		local piece = pieces[instance]
		if not piece then
			return
		end
		pieces[instance] = nil
		piece.hasEnded = true
		list[piece.at] = false
		gone += 1
		if gone > 8 and gone * 2 > #list then
			local kept = {}
			for _, one in list do
				if one then
					table.insert(kept, one)
					one.at = #kept
				end
			end
			list, gone = kept, 0
		end
		core.endNode(piece.scope)
	end

	local function isHere(instance: Instance): boolean
		return instance:HasTag(name) and instance:IsDescendantOf(game)
	end
	-- An event can come later than what it tells of, so what counts is how things are now.
	local function begin(instance: Instance)
		if pieces[instance] or core.hasEnded(scope) or not isHere(instance) then
			return
		end
		local piece: any = { at = #list + 1, hasEnded = false }
		pieces[instance] = piece
		list[piece.at] = piece
		core.scopeIn(scope, nil, function()
			piece.scope = core.current()
			local body = service.component
			-- Only for a body that takes them, as each costs a listener.
			local count, isOpen = debug.info(body, "a")
			local attributes = if count > 1 or isOpen then attributesOf(instance) else nil
			local first, second = body(instance, attributes)
			if service.isPieceProgram then
				if first ~= nil and not piece.hasEnded and not core.hasEnded(scope) then
					error(`failed with {first._tag}, and nobody answered it`, 0)
				end
				first = second
			end
			piece.shape = first
		end, `{service.name} of {instance.Name}`)
	end

	begins(function()
		local added = CollectionService:GetInstanceAddedSignal(name):Connect(begin)
		local removed = CollectionService:GetInstanceRemovedSignal(name):Connect(function(instance)
			if isHere(instance) then
				-- It has the tag again already, or the event comes before it is gone.
				task.wait()
				if isHere(instance) then
					return
				end
			end
			stop(instance)
		end)
		core.cleanup(function()
			added:Disconnect()
			removed:Disconnect()
		end)
		for _, instance in CollectionService:GetTagged(name) do
			begin(instance)
		end
	end)
	return {
		-- At once when the instance is in the game, else as soon as it comes there.
		add = function(instance: Instance, attributes: any?)
			check()
			for key, value in attributes or {} do
				instance:SetAttribute(key, value)
			end
			instance:AddTag(name)
			begin(instance)
		end,
		remove = function(instance: Instance)
			check()
			instance:RemoveTag(name)
			stop(instance)
		end,
		-- What the body gave for this instance, once it is done.
		of = function(instance: Instance): any
			check()
			local piece = pieces[instance]
			return if piece then piece.shape else nil
		end,
		all = function(): { any }
			check()
			local shapes = {}
			for _, piece in list do
				if piece and piece.shape ~= nil then
					table.insert(shapes, piece.shape)
				end
			end
			return shapes
		end,
	}
end

-- A service that runs `body(instance, attributes)` for each instance in the game with the tag, also for those already there. What a body
-- begins ends when the tag or the instance goes. `named`: the name of the tag, or what `tag` gave.
local function Component(name: string, needs: (() -> { any })?, named: any, body: any, isProgram: boolean?): any
	local service: any
	service = Service(name, needs, function()
		return nil, components(service)
	end, true)
	service.tag = if type(named) == "string" then named else named.name
	service.component, service.isPieceProgram = body, isProgram
	return service
end

---- A whole game.

-- Starts services, each after those it needs. A service may wait while it starts: only those that need it wait too. Gives the session, which
-- ends when the server closes.
local function start(services: { any }): any
	local session = core.session
	if not session then
		session = newSession("start()")
		session.effect = effect
		core.session = session
		if game:GetService("RunService"):IsServer() then
			game:BindToClose(function()
				endSession(session)
			end)
		end
	end
	for _, service in services do
		prepare(session, service, session.by, {})
	end
	launch(session)
	task.delay(10, function()
		local text = if session.isEnding then nil else waitingText(session)
		if text then
			warn(`These services have not started after 10 seconds:\n{text}`)
		end
	end)
	return session
end
