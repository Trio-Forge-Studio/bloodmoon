-- What belongs to a scope: `on`, `every`, `cleanup`, players, characters, and what is kept for each player.
local help = require("./game")

local same, log, reported = help.same, help.log, help.reported
local tests = {}

-- Starts one service with this body.
local function begin(game: any, body: () -> any): any
	local service = game.it.Service("Shop", nil, body)
	game.it.start({ service })
	return service
end

-- A program that notes when it is stopped, as `finally` would.
local function sleeper(game: any, name: string)
	return function()
		local thread, isStopped = coroutine.running(), false
		game.core.onStop(function()
			isStopped = true
			game.task.spawn(thread)
		end)
		coroutine.yield()
		game.note(`{name} {if isStopped then "stopped" else "woken"}`)
	end
end

tests["on listens to all that has a Connect, until its scope ends"] = function()
	local game = help.new()
	local listeners, given = {}, 0
	local signal = {
		Connect = function(_, run)
			given += 1
			listeners[run] = true
			return {
				Disconnect = function()
					listeners[run] = nil
				end,
			}
		end,
	}
	begin(game, function()
		game.it.on(signal, function(a, b)
			game.note(`{a} {b}`)
		end)
	end)
	same(given, 1)
	for run in listeners do
		run(1, nil)
		run(false, 2)
	end
	log(game, "1 nil, false 2")
	game.close()
	same(next(listeners), nil)
end

tests["what a handler begins ends with the call, and an error stops no other call"] = function()
	local game = help.new()
	local bell = game.env.Instance.new("BindableEvent")
	begin(game, function()
		game.it.on(bell.Event, function(n)
			game.it.cleanup(function()
				game.note(`-{n}`)
			end)
			if n == 2 then
				error("boom")
			end
			game.task.wait(1)
			game.note(`{n} is done`)
		end)
	end)
	for n = 1, 3 do
		bell:Fire(n)
	end
	game.settle()
	log(game, "-2")
	reported(game, "boom")
	game.pass(1.1)
	log(game, "1 is done, -1, 3 is done, -3")
	bell:Fire(4)
	game.settle()
	game.close()
	game.pass(2)
	log(game, "-4, closed")
	reported(game, "")
end

tests["a program that waits when its scope ends gets to its finally"] = function()
	local game = help.new()
	local bell = game.env.Instance.new("BindableEvent")
	begin(game, function()
		game.it.cleanup(function()
			game.note("first begun")
		end)
		game.it.on(bell.Event, sleeper(game, "handler"))
		game.it.every(1, sleeper(game, "turn"))
	end)
	bell:Fire()
	game.pass(1.1)
	game.close()
	log(game, "turn stopped, handler stopped, first begun, closed")
end

tests["every comes at its time, leaves a turn out while one works, and goes on after an error"] = function()
	local game = help.new()
	local count = 0
	begin(game, function()
		game.it.every(1, function()
			count += 1
			game.note(`{count} at {math.floor(game.env.time() + 0.01)}`)
			if count == 2 then
				error("boom")
			elseif count == 3 then
				game.task.wait(2.5)
			end
		end)
	end)
	game.pass(7.5)
	log(game, "1 at 1, 2 at 2, 3 at 3, 4 at 6, 5 at 7")
	reported(game, "boom")
	game.close()
	game.pass(5)
	log(game, "closed")
	help.raises(function()
		game.it.every(0 / 0, print)
	end, "every: the seconds are a number from 0, and not nan")
end

tests["every does not drift"] = function()
	local game = help.new()
	local count = 0
	begin(game, function()
		game.it.every(0.12, function()
			count += 1
		end)
	end)
	game.pass(120.05)
	-- A turn comes with the first frame after its time. Counted from there, 100 seconds would not be 1000 turns but 900.
	same(math.abs(count - 1000) <= 1, true)
end

tests["a player comes, also one who is there already, and what is theirs ends when they leave"] = function()
	local game = help.new()
	game.world.add_player("Anna")
	begin(game, function()
		game.it.onPlayer(function(player)
			game.note(`+{player.Name}`)
			game.it.cleanup(function()
				game.note(`-{player.Name}`)
			end)
			game.it.on(player.Chatted, function(text)
				game.note(`{player.Name}: {text}`)
			end)
			game.task.wait(1)
			game.note(`{player.Name} stays`)
		end)
	end)
	local ben = game.world.add_player("Ben")
	game.settle()
	log(game, "+Anna, +Ben")
	ben:Destroy()
	game.pass(2)
	log(game, "-Ben, Anna stays")
	game.close()
	log(game, "-Anna, closed")
	game.world.add_player("Cleo")
	game.settle()
	log(game, "")
	reported(game, "")
end

tests["players are told to services in the order of their start, and leave them the other way"] = function()
	local game = help.new()
	local function service(name: string, needs: { any })
		return game.it.Service(name, function()
			return needs
		end, function()
			game.it.onPlayer(function(player)
				game.note(`{name}+{player.Name}`)
				game.it.cleanup(function()
					game.note(`{name}-{player.Name}`)
				end)
			end)
		end)
	end
	local saves = service("Saves", {})
	local shop = service("Shop", { saves })
	game.it.start({ shop, saves })
	local anna = game.world.add_player("Anna")
	game.settle()
	log(game, "Saves+Anna, Shop+Anna")
	anna:Destroy()
	game.settle()
	log(game, "Shop-Anna, Saves-Anna")
end

tests["the last save comes after all that belongs to the player, for five seconds at most"] = function()
	for _, seconds in { 0, 2, 60 } do
		local game = help.new()
		local saves = game.it.Service("Saves", nil, function()
			game.it.onPlayer(function(player)
				game.it.leaving(player, function()
					game.note("saves")
					game.task.wait(1)
					game.note("saved")
				end)
			end)
		end)
		local pets = game.it.Service("Pets", nil, function()
			game.it.onPlayer(function()
				game.it.cleanup(function()
					game.task.wait(seconds)
					game.note("pets are gone")
				end)
			end)
		end)
		local anna = game.world.add_player("Anna")
		game.it.start({ saves, pets })
		anna:Destroy()
		game.pass(4.9)
		log(game, if seconds == 60 then "" else "pets are gone, saves, saved")
		game.pass(2)
		log(game, if seconds == 60 then "saves, saved" else "")
		game.close()
		game.pass(10)
		log(game, "closed")
	end
end

tests["the end of the game waits for the last save, and what that needs lives as long"] = function()
	local game = help.new()
	local requests = game.it.Service("Requests", nil, function()
		game.it.cleanup(function()
			game.note("-Requests")
		end)
	end)
	local saves = game.it.Service("Saves", function()
		return { requests }
	end, function()
		game.it.onPlayer(function(player)
			game.it.leaving(player, function()
				game.task.wait(8)
				game.note(`saved {player.Name}`)
			end)
		end)
	end)
	local pets = game.it.Service("Pets", function()
		return { saves }
	end, function()
		game.it.onPlayer(function(player)
			game.it.cleanup(function()
				game.task.wait(1)
				game.note(`pets of {player.Name}`)
			end)
		end)
	end)
	local anna = game.world.add_player("Anna")
	game.world.add_player("Ben")
	game.it.start({ pets })
	-- She has just left, and he is still there.
	anna:Destroy()
	game.settle()
	game.close()
	game.pass(20)
	log(game, "pets of Anna, pets of Ben, saved Anna, saved Ben, -Requests, closed")
	reported(game, "")
end

tests["leaving runs at once for one who has left already"] = function()
	local game = help.new()
	local anna = game.world.add_player("Anna")
	begin(game, function()
		game.it.onPlayer(function(player)
			-- A plain call that hides its wait goes on beside the scope.
			game.env.task.spawn(function()
				game.task.wait(3)
			end)
			game.it.cleanup(function()
				game.task.wait(2)
				game.it.leaving(player, function()
					game.note("closed the save")
				end)
				game.note("asked")
			end)
		end)
	end)
	anna:Destroy()
	game.pass(3)
	log(game, "asked, closed the save")
	reported(game, "")
end

tests["leaving runs at once for one of whom nothing is left"] = function()
	local game = help.new()
	local anna = game.world.add_player("Anna")
	local bell = game.env.Instance.new("BindableEvent")
	begin(game, function()
		game.it.on(bell.Event, function(player)
			game.task.wait(3)
			game.it.leaving(player, function()
				game.note("closed the save")
			end)
			game.note("asked")
		end)
	end)
	bell:Fire(anna)
	game.settle()
	anna:Destroy()
	game.pass(4)
	log(game, "closed the save, asked")
	reported(game, "")
end

tests["a character comes and goes, and with it what is its own"] = function()
	local game = help.new()
	local Instance = game.env.Instance
	local function character(name: string)
		local model = Instance.new("Model")
		model.Name = name
		model.Parent = game.env.workspace
		return model
	end
	local anna = game.world.add_player("Anna")
	anna.Character = character("first")
	begin(game, function()
		game.it.onCharacter(function(model, player)
			game.note(`+{player.Name} {model.Name}`)
			game.it.cleanup(function()
				game.note(`-{player.Name} {model.Name}`)
			end)
		end)
	end)
	log(game, "+Anna first")
	anna.Character = character("second")
	game.settle()
	log(game, "-Anna first, +Anna second")
	anna.Character = nil
	game.settle()
	log(game, "-Anna second")
	anna.Character = character("third")
	local ben = game.world.add_player("Ben")
	ben.Character = character("fourth")
	game.settle()
	log(game, "+Anna third, +Ben fourth")
	anna:Destroy()
	game.settle()
	log(game, "-Anna third")
	game.close()
	log(game, "-Ben fourth, closed")
end

tests["a new character ends what belongs to the last one, also when nobody said that it went"] = function()
	local game = help.new()
	local anna = game.world.add_player("Anna")
	begin(game, function()
		game.it.onCharacter(function(model)
			game.note(`+{model.Name}`)
			game.it.cleanup(function()
				game.note(`-{model.Name}`)
			end)
		end)
	end)
	local first, second = game.env.Instance.new("Model"), game.env.Instance.new("Model")
	first.Name, second.Name = "first", "second"
	game.world.fire(anna, "CharacterAdded", first)
	game.world.fire(anna, "CharacterAdded", second)
	game.world.fire(anna, "CharacterRemoving", first)
	game.settle()
	log(game, "+first, -first, +second")
end

tests["inside onPlayer, onCharacter is for that player only"] = function()
	local game = help.new()
	for _, name in { "Anna", "Ben" } do
		local player = game.world.add_player(name)
		local model = game.env.Instance.new("Model")
		model.Name = `of {name}`
		model.Parent = game.env.workspace
		player.Character = model
	end
	begin(game, function()
		game.it.onPlayer(function(player)
			game.it.onCharacter(function(model)
				game.note(`{player.Name}: {model.Name}`)
			end)
		end)
	end)
	log(game, "Anna: of Anna, Ben: of Ben")
end

tests["perPlayer makes one value when it is asked for, and forgets it when they have left"] = function()
	local game = help.new()
	local anna = game.world.add_player("Anna")
	local visits
	begin(game, function()
		visits = game.it.perPlayer(function(player)
			game.note(`for {player.Name}`)
			return { said = 0 }
		end)
		game.it.onPlayer(function(player)
			visits.of(player).said += 1
			game.it.cleanup(function()
				game.note(`said {visits.of(player).said}`)
			end)
		end)
	end)
	visits.of(anna).said += 1
	log(game, "for Anna")
	anna:Destroy()
	game.settle()
	log(game, "said 2")
	same(visits.of(anna), nil)
	local ben = game.world.add_player("Ben")
	game.settle()
	same(visits.of(ben).said, 1)
	game.close()
	same(visits.of(ben), nil)
end

tests["the same on a client, whose player is there already"] = function()
	local game = help.new({ is_server = false })
	begin(game, function()
		game.it.onPlayer(function(player)
			game.note(player == game.env.game:GetService("Players").LocalPlayer)
		end)
	end)
	log(game, "true")
end

-- Random joins, leaves, services and their ends, against what each piece has to have been told.
tests["random players: each piece begins once and ends once, before the save"] = function()
	for seed = 1, 300 do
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
		local game = help.new()
		local pieces, saves, players = {}, {}, {}
		local save = game.it.Service("Saves", nil, function()
			game.it.onPlayer(function(player)
				check(not saves[player], "one save for each player")
				saves[player] = "open"
				game.it.leaving(player, function()
					check(saves[player] == "open", "one last save for each player")
					saves[player] = "closing"
					for _, one in pieces do
						check(one.player ~= player or one.ended, `the save of {player.Name} closes while {one.name} still works`)
					end
					game.task.wait(draw(4) / 4)
					saves[player] = "closed"
				end)
			end)
		end)
		local services = { save }
		for i = 1, draw(4) do
			local wait = draw(3) - 1
			table.insert(services, game.it.Service(`S{i}`, function()
				return { save }
			end, function()
				game.task.wait(wait / 2)
				game.it.onPlayer(function(player)
					local one: any = { player = player, name = `S{i} of {player.Name}` }
					table.insert(pieces, one)
					check(saves[player] == "open", `{one.name} begins with an open save`)
					for _, other in pieces do
						check(other == one or other.name ~= one.name, `{one.name} begins once`)
					end
					local kind = draw(4)
					game.it.cleanup(function()
						check(not one.ended, `{one.name} ends once`)
						if kind == 1 then
							game.task.wait(draw(6) / 4)
						end
						one.ended = true
					end)
					if kind == 2 then
						game.task.wait(draw(4) / 2)
						check(not one.ended, `{one.name} goes on after its end`)
					elseif kind == 3 then
						error("on purpose")
					end
				end)
			end))
		end
		local here = {}
		local function join()
			local player = game.world.add_player(`P{#players + 1}`)
			table.insert(players, player)
			table.insert(here, player)
		end
		join()
		game.it.start(services)
		for _ = 1, 20 do
			local kind = draw(4)
			if kind <= 2 then
				join()
			elseif kind == 3 and #here > 0 then
				table.remove(here, draw(#here)):Destroy()
			end
			if draw(2) == 1 then
				game.pass(draw(4) / 4)
			end
		end
		game.close()
		-- Players still leave while it closes.
		while #here > 0 and draw(4) > 1 do
			table.remove(here, draw(#here)):Destroy()
			game.pass(draw(4) / 4)
		end
		game.pass(20)
		check(game.log[1] == "closed", "it closes")
		for _, one in pieces do
			check(one.ended, `{one.name} ended`)
		end
		for player, how in saves do
			check(how == "closed", `the save of {player.Name} is {how}`)
		end
		for _, one in game.reports do
			check(string.find(one.text, "on purpose", 1, true), one.text)
		end
		check(#game.thrown == 0, game.thrown[1])
	end
end

return tests
