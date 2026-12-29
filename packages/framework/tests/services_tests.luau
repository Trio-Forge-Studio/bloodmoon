-- Services: their order, their waits, their errors and their end; what stands in for them in a test.
local help = require("./game")

local same, log, reported = help.same, help.log, help.reported
local tests = {}

-- A service that notes its start and its end. `needs` are services; `body` runs between.
local function service(game: any, name: string, needs: { any }?, body: ((any) -> any)?): any
	return game.it.Service(name, needs and function()
		return needs
	end, function()
		game.note(`+{name}`)
		game.it.cleanup(function()
			game.note(`-{name}`)
		end)
		return nil, if body then body(game) else { name = name }
	end, true)
end

tests["a service starts after those it needs, once, and ends before them"] = function()
	local game = help.new()
	local saves = service(game, "Saves")
	local announce = service(game, "Announce")
	local shop = service(game, "Shop", { saves, announce })
	local pets = service(game, "Pets", { saves, shop })
	game.it.start({ pets, shop, announce, saves })
	log(game, "+Saves, +Announce, +Shop, +Pets")
	game.it.start({ shop })
	log(game, "")
	game.close()
	game.settle()
	log(game, "-Pets, -Shop, -Announce, -Saves, closed")
	reported(game, "")
end

tests["a service that waits holds up only those that need it"] = function()
	local game = help.new()
	local map = service(game, "Map", nil, function()
		game.task.wait(2)
		game.note("map is there")
		return {}
	end)
	local doors = service(game, "Doors", { map })
	local shop = service(game, "Shop")
	game.it.start({ map, doors, shop })
	log(game, "+Map, +Shop")
	game.pass(3)
	log(game, "map is there, +Doors")
	game.pass(10)
	same(#game.said, 0)
end

tests["after ten seconds a message says who waits for whom"] = function()
	local game = help.new()
	local map = service(game, "Map", nil, function()
		game.task.wait(1000)
	end)
	local doors = service(game, "Doors", { map })
	local alarm = service(game, "Alarm", { doors, service(game, "Shop") })
	game.it.start({ map, doors, alarm })
	game.pass(9.9)
	same(#game.said, 0)
	game.pass(0.2)
	same(game.said[1], "warn: These services have not started after 10 seconds:\nMap is still in its own body\nDoors waits for Map\nAlarm waits for Doors")
	game.pass(100)
	same(#game.said, 1)
end

tests["a circle is named with its members, and the others start"] = function()
	local game = help.new()
	local a, b, c
	a = service(game, "A", {})
	b = service(game, "B", { a })
	c = service(game, "C", { b })
	a.needs = function()
		return { c }
	end
	local needy = service(game, "Needy", { b })
	local free = service(game, "Free")
	game.it.start({ needy, free, a, b, c })
	log(game, "+Free")
	reported(game, "these services wait for each other: B needs A, A needs C, C needs B\nNeedy was not started: it needs B, which did not start")
	game.pass(11)
	same(#game.said, 0)
end

tests["a service that needs itself is a circle too"] = function()
	local game = help.new()
	local a
	a = game.it.Service("A", function()
		return { a }
	end, function() end)
	game.it.start({ a })
	reported(game, "these services wait for each other: A needs A")
end

tests["a circle through a helper is named when it closes"] = function()
	local game = help.new()
	local a, b
	a = service(game, "A", nil, function()
		game.task.wait(1)
		local _, value = b.run()
		return value
	end)
	b = service(game, "B", nil, function()
		game.task.wait(2)
		local _, value = a.run()
		return value
	end)
	game.it.start({ a, b })
	game.pass(3)
	log(game, "+A, +B, -B, -A")
	reported(
		game,
		"B: these services wait for each other: B needs A, A needs B\nA: B was not started: it stopped with an error"
	)
end

tests["a service that throws stops with those that need it, and the others run"] = function()
	local game = help.new()
	local bad = service(game, "Bad", nil, function()
		error("no map")
	end)
	local late = service(game, "Late", nil, function()
		game.task.wait(1)
		error("no answer")
	end)
	local pad = service(game, "Pad", { bad })
	local door = service(game, "Door", { pad, late })
	local shop = service(game, "Shop", { late })
	local free = service(game, "Free")
	game.it.start({ bad, late, pad, door, shop, free })
	log(game, "+Bad, -Bad, +Late, +Free")
	reported(game, "Bad: no map\nPad was not started: it needs Bad, which did not start: no map\nDoor was not started: it needs Pad, which did not start")
	game.pass(2)
	log(game, "-Late")
	reported(game, "Late: no answer\nShop was not started: it needs Late, which did not start: no answer")
end

tests["a program that fails is an error, and what a plain function gives is its value whatever it looks like"] = function()
	local game = help.new()
	local NoMap = game.effect.TaggedError("NoMap")
	local bad = game.it.Service("Bad", nil, function()
		return NoMap.new({})
	end, true)
	local plain = game.it.Service("Plain", nil, function()
		return { _tag = "Lobby" }
	end)
	local program = game.it.Service("Program", nil, function()
		return nil, NoMap.new({})
	end, true)
	local function look(service)
		local failure, value = service.run()
		same(failure, nil)
		game.note(value._tag)
	end
	local user = game.it.Service("User", function()
		return { plain, program }
	end, function()
		look(plain)
		look(program)
	end)
	game.it.start({ bad, user })
	log(game, "Lobby, NoMap")
	reported(game, "Bad: failed with NoMap, and nobody answered it")
end

tests["what a service registers begins when its body is done"] = function()
	local game = help.new()
	local bell = game.env.Instance.new("BindableEvent")
	game.world.add_player("Anna")
	local shop = service(game, "Shop", nil, function()
		game.it.on(bell.Event, function(text)
			game.note(`heard {text}`)
		end)
		game.it.onPlayer(function(player)
			game.note(`hello {player.Name}`)
		end)
		bell:Fire("too early")
		game.task.wait(1)
		game.note("body is done")
		return {}
	end)
	local other = service(game, "Other", { shop })
	game.it.start({ shop, other })
	game.settle()
	log(game, "+Shop")
	game.pass(1)
	log(game, "body is done, hello Anna, +Other")
	bell:Fire("now")
	game.settle()
	log(game, "heard now")
	reported(game, "")
end

tests["when the server closes, services end after those that need them, also when they wait"] = function()
	local game = help.new()
	local function slow(seconds: number)
		return function()
			game.it.cleanup(function()
				game.task.wait(seconds)
				game.note(`{seconds} s`)
			end)
		end
	end
	local saves = service(game, "Saves", nil, slow(0.25))
	local shop = service(game, "Shop", { saves }, slow(2))
	local pets = service(game, "Pets", { saves }, slow(1))
	game.it.start({ saves, shop, pets })
	table.clear(game.log)
	game.close()
	game.pass(3)
	log(game, "1 s, -Pets, 2 s, -Shop, 0.25 s, -Saves, closed")
	reported(game, "")
end

tests["the server gives its close to the game, and a client has none"] = function()
	for _, isServer in { true, false } do
		local game = help.new({ is_server = isServer })
		local real, onClose = game.env.game, nil
		-- The world of the tests never closes.
		game.env.game = {
			GetService = function(_, name)
				return real:GetService(name)
			end,
			BindToClose = function(_, run)
				same(onClose, nil)
				onClose = run
			end,
		}
		local shop = service(game, "Shop", nil, function()
			game.it.cleanup(function()
				game.task.wait(1)
			end)
		end)
		game.it.start({ shop })
		game.it.start({ service(game, "Late") })
		same(onClose ~= nil, isServer)
		if onClose then
			game.env.task.spawn(function()
				onClose()
				game.note("closed")
			end)
			game.pass(2)
			log(game, "+Shop, +Late, -Late, -Shop, closed")
		end
	end
end

tests["a service that never ends holds up the others for five seconds"] = function()
	local game = help.new()
	local saves = service(game, "Saves")
	local shop = service(game, "Shop", { saves }, function()
		game.it.cleanup(function()
			game.task.wait(60)
		end)
	end)
	local pets = service(game, "Pets", { shop })
	game.it.start({ pets })
	table.clear(game.log)
	game.close()
	game.pass(4.5)
	log(game, "-Pets")
	game.pass(1)
	log(game, "-Shop, -Saves, closed")
	reported(game, "Shop should have ended 5 seconds ago, and still works")
end

tests["after five seconds all the others end, however many never do"] = function()
	local game = help.new()
	local function stuck()
		game.it.cleanup(function()
			game.task.wait(60)
		end)
	end
	local saves = service(game, "Saves")
	local shop = service(game, "Shop", { saves }, stuck)
	local pets = service(game, "Pets", { shop }, stuck)
	game.it.start({ pets })
	table.clear(game.log)
	game.close()
	game.pass(5.5)
	log(game, "-Pets, -Saves")
	game.pass(5)
	log(game, "-Shop, closed")
end

tests["a program that is through after it was stopped has not started"] = function()
	local game = help.new()
	local bell = game.env.Instance.new("BindableEvent")
	local slow = service(game, "Slow", nil, function()
		game.it.on(bell.Event, function()
			game.note("heard")
		end)
		-- As a program whose `finally` takes its time.
		game.core.onStop(function() end)
		game.task.wait(2)
		game.note("through")
		return {}
	end)
	local other = service(game, "Other", { slow })
	game.it.start({ slow, other })
	game.pass(1)
	game.close()
	game.pass(1.5)
	bell:Fire()
	game.pass(5)
	log(game, "+Slow, through, -Slow, closed")
	reported(game, "")
end

tests["a service that is still starting is stopped, and nothing starts after it"] = function()
	local game = help.new()
	local map = service(game, "Map", nil, function()
		game.task.wait(2)
		game.note("goes on")
	end)
	local doors = service(game, "Doors", { map })
	game.it.start({ map, doors })
	game.pass(1)
	game.close()
	game.pass(20)
	log(game, "+Map, -Map, closed")
	reported(game, "")
	same(#game.said, 0)
end

tests["a thread that was stopped in need is not woken when the service starts"] = function()
	local game = help.new()
	local map = service(game, "Map", nil, function()
		game.task.wait(2)
		return {}
	end)
	local waiting
	game.test(function()
		waiting = coroutine.running()
		local failure = game.it.need(map)
		game.note(`need gave {failure}`)
		local _, value = game.effect.suspend()
		game.note(`woken with {value}`)
	end)
	game.effect.wake(waiting, nil, "stopped")
	log(game, "+Map, need gave stopped")
	game.pass(3)
	log(game, "")
	game.effect.wake(waiting, "mine")
	log(game, "woken with mine")
end

tests["a thread that ends a session comes back once, also when its wait is ended before"] = function()
	local game = help.new()
	local saves = service(game, "Saves", nil, function()
		game.it.cleanup(function()
			game.task.wait(2)
			game.note("saved")
			return nil
		end, true)
	end)
	local session = game.test(function()
		game.it.need(saves)
	end)
	local ending
	game.env.task.spawn(function()
		ending = coroutine.running()
		game.it.endSession(session)
		game.note("over")
		local _, value = game.effect.suspend()
		game.note(`woken with {value}`)
	end)
	game.effect.wake(ending, nil, "stopped")
	log(game, "+Saves")
	game.pass(3)
	log(game, "saved, -Saves, over")
	game.effect.wake(ending, "mine")
	log(game, "woken with mine")
end

tests["a thread that waited for a service that failed is not woken again when it ends"] = function()
	local game = help.new()
	local map = service(game, "Map", nil, function()
		game.task.wait(3)
		error("no map", 0)
	end)
	-- Begins before the map, so ends after it: its handler still waits when the map ends.
	local shop = service(game, "Shop", nil, function()
		game.it.every(1, function()
			local ok = pcall(game.it.need, map)
			game.note(`need worked: {ok}`)
			local _, value = game.effect.suspend()
			game.note(`woken with {value}`)
			return nil
		end, true)
		return {}
	end)
	game.it.start({ shop, map })
	game.pass(4)
	log(game, "+Shop, +Map, -Map, need worked: false")
	reported(game, "Map: no map")
	game.close()
	game.pass(10)
	log(game, "-Shop, closed")
end

tests["who waits for a service that the close ends while it starts hears that it has ended"] = function()
	local game = help.new()
	local map = service(game, "Map", nil, function()
		game.task.wait(1000)
		return {}
	end)
	-- Begins before the map, so ends after it: its handler is still there to hear it.
	local shop = service(game, "Shop", nil, function()
		game.it.every(1, function()
			local _, why = pcall(game.it.need, map)
			game.note((string.gsub(tostring(why), "^.-:%d+: ", "")))
			return nil
		end, true)
		return {}
	end)
	game.it.start({ shop, map })
	game.pass(2)
	log(game, "+Shop, +Map")
	game.close()
	game.pass(10)
	log(game, "Map has ended, -Map, -Shop, closed")
end

tests["a test starts one service and what it needs, and ends all of it"] = function()
	local game = help.new()
	local saves = service(game, "Saves", nil, function()
		game.task.wait(1)
		return { of = 1 }
	end)
	local shop = service(game, "Shop", { saves })
	service(game, "Pets", { shop })
	local session = game.test(function()
		game.it.cleanup(function()
			game.note("-test")
		end)
		local _, value = shop.run()
		game.note(`got {value.name}`)
		shop.run()
		game.note("again")
	end)
	log(game, "+Saves")
	game.pass(1.1)
	log(game, "+Shop, got Shop, again")
	same(game.finish(session)(), true)
	log(game, "-test, -Shop, -Saves")
	local second = game.test(function()
		shop.run()
	end)
	game.pass(1.1)
	log(game, "+Saves, +Shop")
	game.finish(second)
	log(game, "-Shop, -Saves")
	reported(game, "")
end

tests["a service that did not start raises where it is asked for"] = function()
	local game = help.new()
	local bad = service(game, "Bad", nil, function()
		game.task.wait(1)
		error("no map", 0)
	end)
	local shop = service(game, "Shop", { bad })
	game.test(function()
		local ok, err = pcall(shop.run)
		game.note(`{ok} {string.gsub(err, "^.-:%d+: ", "")}`)
	end)
	game.pass(2)
	log(game, "+Bad, -Bad, false Shop was not started: it needs Bad, which did not start: no map")
	reported(game, "Bad: no map")
end

tests["a stand-in replaces a service, and what that needs does not start"] = function()
	local game = help.new()
	local saves = service(game, "Saves")
	local announce = service(game, "Announce", { saves })
	local shop = service(game, "Shop", { announce }, function()
		local _, value = announce.run()
		return { say = value.say, shout = value.shout }
	end)
	game.test(function()
		game.it.standIn(announce, {
			say = function(text)
				game.note(`said {text}`)
			end,
		})
		local _, value = shop.run()
		value.say("hi")
		local ok, err = pcall(value.shout)
		game.note(`{ok} {string.gsub(err, "^.-:%d+: ", "")}`)
	end)
	log(game, "+Shop, said hi, false Announce.shout is called, and the stand-in of Announce does not have it")
	reported(game, "")
end

tests["a stand-in can keep the rest of the real service"] = function()
	local game = help.new()
	local announce = service(game, "Announce", nil, function()
		return { say = "real say", shout = "real shout" }
	end)
	local values = {}
	local session = game.test(function()
		game.it.standIn(announce, function(real)
			return { say = `not {real.say}` }
		end)
		local _, value = announce.run()
		values = value
	end)
	same(values.say, "not real say")
	same(values.shout, "real shout")
	log(game, "+Announce")
	-- Another session has the real one, but one made from this one has the stand-in too.
	game.test(function()
		local _, value = announce.run()
		same(value.say, "real say")
	end)
	game.test(function()
		local _, value = announce.run()
		same(value.say, "not real say")
	end, session)
	reported(game, "")
end

tests["a stand-in that comes too late says who had started the service"] = function()
	local game = help.new()
	local announce = service(game, "Announce")
	local shop = service(game, "Shop", { announce })
	game.test(function()
		shop.run()
		local ok, err = pcall(game.it.standIn, announce, {})
		game.note(`{ok} {string.gsub(err, "^.-:%d+: ", "")}`)
		ok, err = pcall(game.it.standIn, shop, {})
		game.note(`{ok} {string.gsub(err, "^.-:%d+: ", "")}`)
	end)
	log(
		game,
		"+Announce, +Shop, false standIn: Announce was started already, by Shop. Write standIn before that, "
			.. "false standIn: Shop was started already, by the test. Write standIn before that"
	)
end

tests["outside a service nothing can be begun or asked for"] = function()
	local game = help.new()
	local shop = service(game, "Shop")
	help.raises(function()
		shop.run()
	end, "Shop works only inside a service or a test")
	help.raises(function()
		game.it.on(game.env.Instance.new("BindableEvent").Event, print)
	end, "a listener belongs to nothing here")
	help.raises(function()
		game.it.every(1, print)
	end, "every belongs to nothing here")
	help.raises(function()
		game.it.cleanup(print)
	end, "a cleanup belongs to nothing here")
	help.raises(function()
		game.it.onPlayer(print)
	end, "onPlayer belongs to nothing here")
end

tests["the session of start() can be read, with its module of programs, and that of a test is not it"] = function()
	local game = help.new()
	local shop = service(game, "Shop")
	game.test(function()
		shop.run()
	end)
	same(game.core.session, nil)
	game.it.start({ shop })
	local session = game.core.session
	same(session.effect, game.effect)
	same(session.entries[shop].state, "started")
	game.it.start({ service(game, "Late") })
	same(game.core.session, session)
end

tests["a service and a component say that they are services"] = function()
	local game = help.new()
	same(service(game, "Shop").isService, true)
	same(game.it.Component("Doors", nil, "Door", function() end).isService, true)
end

tests["why a body failed at the start can be read, with the way there"] = function()
	local game = help.new()
	local NoMap = game.effect.TaggedError("NoMap")
	local bad = service(game, "Bad", nil, function()
		error("no map", 0)
	end)
	local failing = game.it.Service("Failing", nil, function()
		return NoMap.new({})
	end, true)
	local late = service(game, "Late", nil, function()
		game.task.wait(1)
		error("no answer", 0)
	end)
	local pad = service(game, "Pad", { bad })
	local fine = service(game, "Fine")
	game.it.start({ bad, failing, late, pad, fine })
	local entries = game.core.session.entries
	same(entries[bad].problem.err, "no map")
	same(type(entries[bad].problem.trace), "string")
	same(entries[failing].problem.err, "failed with NoMap, and nobody answered it")
	same(entries[late].problem, nil)
	same(entries[pad].problem, nil)
	same(entries[fine].problem, nil)
	game.pass(2)
	same(entries[late].problem.err, "no answer")
	table.clear(game.reports)
	-- Asked for long after the failure was reported.
	game.it.start({ service(game, "Shop", { late }) })
	reported(game, "Shop was not started: it needs Late, which did not start: no answer")
end

-- Random services, some of which wait, throw, or need what lies in a circle, against a plain model.
tests["random services start and end as a plain model says"] = function()
	for seed = 1, 400 do
		local random = seed * 7919 + 13
		local function draw(n: number): number
			random = (random * 1103515245 + 12345) % 2147483648
			return random // 65536 % n + 1
		end
		local game = help.new()
		local count = draw(8)
		local plan: { any } = {}
		local services: { any } = {}
		for i = 1, count do
			-- In quarters of a second. Mostly at once.
			plan[i] = { i = i, needs = {}, start = if draw(2) == 1 then 0 else draw(4), stop = if draw(2) == 1 then 0 else draw(4), throws = draw(8) == 1 }
			for j = 1, count do
				-- Mostly the ones before, so that circles are rare.
				if draw(3) == 1 and (j < i or draw(12) == 1) then
					table.insert(plan[i].needs, j)
				end
			end
		end
		local function now(): number
			return math.round(game.env.time() * 4)
		end
		for i, one in plan do
			services[i] = game.it.Service(`S{i}`, function()
				local list = {}
				for _, j in one.needs do
					table.insert(list, services[j])
				end
				return list
			end, function()
				same(one.began, nil)
				one.began = now()
				game.it.cleanup(function()
					one.ends = now()
					game.task.wait(one.stop / 4)
					one.ended = now()
				end)
				for _, j in one.needs do
					local _, value = services[j].run()
					same(value, j)
				end
				if one.start > 0 then
					game.task.wait(one.start / 4)
				end
				if one.throws then
					error("on purpose")
				end
				one.started = now()
				return i
			end)
		end

		-- The model. When it is ready: when the last it needs is ready, and its own time. `math.huge`: never.
		local isOpen, ready, begins = {}, {}, {}
		local function reaches(from: number, goal: number, seen: { [number]: boolean }): boolean
			for _, j in plan[from].needs do
				if j == goal then
					return true
				elseif not seen[j] then
					seen[j] = true
					if reaches(j, goal, seen) then
						return true
					end
				end
			end
			return false
		end
		local function readyAt(i: number): number
			if ready[i] then
				return ready[i]
			elseif reaches(i, i, {}) then
				ready[i], begins[i] = math.huge, math.huge
				return math.huge
			end
			local at = 0
			for _, j in plan[i].needs do
				at = math.max(at, readyAt(j))
			end
			begins[i] = at
			ready[i] = if plan[i].throws then math.huge else at + plan[i].start
			return ready[i]
		end
		local list = {}
		for i = 1, count do
			readyAt(i)
			table.insert(list, draw(#list + 1), services[i])
		end
		game.it.start(list)
		game.pass(0.25 * draw(24) + 0.1)
		local closing = game.env.time() * 4
		for i, one in plan do
			local wanted = if begins[i] <= closing then begins[i] else nil
			local isRight = one.began == wanted or one.began and wanted and math.abs(one.began - wanted) <= 1
			if not isRight then
				error(`seed {seed}: S{i} began at {one.began}, and not at {wanted}`)
			end
			for _, j in one.needs do
				if one.began and not (plan[j].started and plan[j].started <= one.began) then
					error(`seed {seed}: S{i} began before S{j} was there`)
				end
			end
		end
		game.close()
		game.pass(30)
		same(game.log[#game.log], "closed")
		for i, one in plan do
			if (one.began ~= nil) ~= (one.ended ~= nil) then
				error(`seed {seed}: S{i} began at {one.began} and ended at {one.ended}`)
			end
			for _, j in one.needs do
				if one.started and plan[j].ends < one.ended then
					error(`seed {seed}: S{j} began to end at {plan[j].ends}, before S{i} was through at {one.ended}`)
				end
			end
		end
	end
end

return tests
