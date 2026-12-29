-- `bloodmoon/testing`, on a world as a spec has it.

local help = require("./roblox_world")
local make_players = require("../players").make

local same, list, raises, run = help.same, help.list, help.raises, help.run
local tests = {}

-- A world, and the module for it. `of` is "server", "client" or nil for both.
local function with(of: string?): (any, any, any)
	local options: any = if of then { spec = { note = "THE NOTE" } } else { is_client = true }
	local w = help.world(of == "client", options)
	local players = make_players({
		visits = w.visits,
		typeof = w.typeof,
		failure_of = function(thrown)
			return thrown
		end,
		wait_for = w.wait_for,
		env = w.env,
	})
	return w, players.testing, players
end

tests["a player joins, and gets a character and an interface"] = function()
	local w, testing = with()
	local game, seen = w.env.game, {}
	local gui = w.env.Instance.new("ScreenGui")
	gui.Name, gui.Parent = "Hud", game:GetService("StarterGui")
	w.env.Instance.new("Tool", game:GetService("StarterPack")).Name = "Sword"
	game.Players.PlayerAdded:Connect(function(player)
		table.insert(seen, `{player} joins with {player.Character}`)
		player.CharacterAdded:Connect(function(model)
			table.insert(seen, `{model} in {model.Parent} at {model.PrimaryPart.Position}`)
		end)
		player.CharacterAppearanceLoaded:Connect(function(model)
			table.insert(seen, `looks in {model.Parent}`)
		end)
	end)
	local anna = testing.addPlayer("Anna")
	-- As in Studio: both signals come before the character is in the world.
	list(seen, "Anna joins with nil Anna in nil at 0, 0, 0 looks in nil")
	same(anna.Character.Parent, w.env.workspace)
	same(anna.Character.PrimaryPart.Position.Y, 3)
	same(anna.Character.UpperTorso.Size, w.env.Vector3.new(2, 1.6, 1))
	same(anna.Character.Humanoid.Health, 100)
	same(anna.Character.PrimaryPart.Name, "HumanoidRootPart")
	same(anna.PlayerGui.Hud ~= gui, true)
	same(anna.Backpack.Sword.ClassName, "Tool")
	same(game.Players:GetPlayerFromCharacter(anna.Character), anna)
	same(game.Players.LocalPlayer, nil)
end

tests["the same name has the same UserId, and another name another"] = function()
	local w, testing = with()
	local first = testing.addPlayer("Anna").UserId
	local other = testing.addPlayer("Bob").UserId
	testing.removePlayer(w.env.game.Players.Anna)
	same(testing.addPlayer("Anna").UserId, first)
	same(first ~= other, true)
	same(first % 1 == 0 and first > 0 and first < 2 ^ 53, true)
	same(testing.addPlayer("Carla", 7).UserId, 7)
	raises(function()
		testing.addPlayer("Dora", 7)
	end, "Carla is in the game with the UserId 7 already")
	raises(function()
		testing.addPlayer("Bob")
	end, "Bob is already in the game")
end

tests["without CharacterAutoLoads there is no character before LoadCharacter"] = function()
	local w, testing = with()
	w.env.game.Players.CharacterAutoLoads = false
	local anna = testing.addPlayer("Anna")
	same(anna.Character, nil)
	anna:LoadCharacter()
	local first = anna.Character
	same(first.Parent, w.env.workspace)
	anna:LoadCharacter()
	same(first.Parent, nil)
	same(anna.Character ~= first, true)
end

tests["who dies comes back"] = function()
	local w, testing = with()
	local anna = testing.addPlayer("Anna")
	local first = anna.Character
	first.Humanoid:TakeDamage(100)
	run(w, function()
		w.env.task.wait(w.env.game.Players.RespawnTime - 1)
		same(anna.Character, first)
		w.env.task.wait(2)
	end)
	same(anna.Character ~= first and anna.Character.Humanoid.Health, 100)
end

tests["a character of the game's own, above a SpawnLocation"] = function()
	local w, testing = with()
	local env = w.env
	local model, root = env.Instance.new("Model"), env.Instance.new("Part")
	root.Parent, model.PrimaryPart, model.Name = model, root, "StarterCharacter"
	model.Parent = env.game:GetService("StarterPlayer")
	local spot = env.Instance.new("SpawnLocation")
	spot.Size, spot.Position, spot.Parent = env.Vector3.new(4, 2, 4), env.Vector3.new(10, 5, 0), env.workspace
	local made = testing.addPlayer("Anna").Character
	same(made.Name, "Anna")
	same(made.PrimaryPart ~= root, true)
	same(tostring(made.PrimaryPart.Position), "10, 9, 0")
end

tests["a player leaves, and nothing runs at their computer any more"] = function()
	local w, testing = with()
	local env, seen = w.env, {}
	env.game.Players.PlayerRemoving:Connect(function(player)
		table.insert(seen, `{player} leaves`)
	end)
	local anna = testing.addPlayer("Anna")
	testing.asPlayer(anna, function()
		env.task.spawn(function()
			while true do
				env.task.wait(1)
				table.insert(seen, "tick")
			end
		end)
		env.game:GetService("RunService").Heartbeat:Connect(function()
			table.insert(seen, "frame")
		end)
	end)
	testing.removePlayer(anna)
	same(
		run(w, function()
			env.task.wait(3)
		end),
		"done"
	)
	list(seen, "Anna leaves")
	-- Neither the loop nor the connection can still wake anybody.
	same(
		run(w, function()
			coroutine.yield()
		end),
		"stuck"
	)
	raises(function()
		testing.removePlayer(anna)
	end, "removePlayer: Anna has left the game")
	raises(function()
		testing.asPlayer(anna, print)
	end, "asPlayer: Anna has left the game")
end

for _, of in { "both", "server", "client" } do
	tests[`asPlayer is the client of that player, for a spec of {of}`] = function()
		local w, testing = with(if of == "both" then nil else of)
		local env = w.env
		local players, service = env.game.Players, env.game:GetService("RunService")
		local before = players.LocalPlayer
		local sides = `{service:IsServer()} {service:IsClient()}`
		local anna = testing.addPlayer("Anna")
		local a, b = testing.asPlayer(anna, function()
			same(players.LocalPlayer, anna)
			same(service:IsServer() or service:IsEdit(), false)
			same(service:IsClient() and service:IsRunning() and service:IsStudio(), true)
			service.RenderStepped:Connect(print)
			raises(function()
				env.game:GetService("DataStoreService"):GetDataStore("a")
			end, "DataStore can't be accessed from client\nThis runs as Anna, inside `asPlayer`.")
			raises(function()
				env.Instance.new("RemoteEvent"):FireAllClients()
			end, "FireAllClients can only be called from the server")
			return 1, "x"
		end)
		same(`{a} {b}`, "1 x")
		same(players.LocalPlayer, before)
		same(`{service:IsServer()} {service:IsClient()}`, sides)
	end
end

tests["after an error in asPlayer all is as before"] = function()
	local w, testing = with()
	local anna = testing.addPlayer("Anna")
	raises(function()
		testing.asPlayer(anna, function()
			error("no", 0)
		end)
	end, "no")
	same(w.env.game.Players.LocalPlayer, nil)
end

tests["what a player's code starts stays theirs, after a wait too"] = function()
	local w, testing = with()
	local env, seen = w.env, {}
	local players = env.game.Players
	local anna, bob = testing.addPlayer("Anna"), testing.addPlayer("Bob")
	local event = env.Instance.new("BindableEvent")
	local function look(what: string)
		table.insert(seen, `{what}:{players.LocalPlayer}`)
	end
	same(
		run(w, function()
			testing.asPlayer(anna, function()
				env.task.delay(2, look, "delay")
				event.Event:Connect(function()
					look("event")
				end)
				testing.asPlayer(bob, function()
					env.task.wait(1)
					look("inner")
				end)
				env.task.wait(3)
				look("waited")
			end)
			look("outside")
		end),
		"done"
	)
	event:Fire()
	list(seen, "inner:Bob delay:Anna waited:Anna outside:nil event:Anna")
end

tests["what a client sends comes from that player, and the server answers as the server"] = function()
	local w, testing = with()
	local env, seen = w.env, {}
	local event, call = env.Instance.new("RemoteEvent"), env.Instance.new("RemoteFunction")
	local service = env.game:GetService("RunService")
	event.OnServerEvent:Connect(function(player, what)
		table.insert(seen, `{player} {what} {service:IsServer()} {env.game.Players.LocalPlayer}`)
	end)
	call.OnServerInvoke = function(player, what)
		env.task.wait(1)
		return `{player} {what} {service:IsServer()} {env.game.Players.LocalPlayer}`
	end
	testing.addPlayer("Bob")
	local anna = testing.addPlayer("Anna")
	run(w, function()
		testing.asPlayer(anna, function()
			event:FireServer("buys")
			table.insert(seen, call:InvokeServer("asks"))
			same(env.game.Players.LocalPlayer, anna)
		end)
	end)
	list(seen, "Anna buys true nil Anna asks true nil")
end

tests["each player hears what is sent to them, and what is sent to all"] = function()
	local w, testing = with()
	local event, seen = w.env.Instance.new("RemoteEvent"), {}
	local anna, bob = testing.addPlayer("Anna"), testing.addPlayer("Bob")
	-- Before anybody listens: it is kept for the one it was sent to.
	event:FireClient(bob, "early")
	for _, player in { anna, bob } do
		testing.asPlayer(player, function()
			event.OnClientEvent:Connect(function(what)
				table.insert(seen, `{w.env.game.Players.LocalPlayer}:{what}`)
			end)
		end)
	end
	event:FireClient(anna, "one")
	event:FireAllClients("all")
	list(seen, "Bob:early Anna:one Anna:all Bob:all")
	-- The world's own side is at the computer of the first player.
	event.OnClientEvent:Connect(function(what)
		table.insert(seen, `test:{what}`)
	end)
	table.clear(seen)
	event:FireClient(bob, "two")
	event:FireClient(anna, "three")
	list(seen, "Bob:two test:three Anna:three")
end

tests["each player answers InvokeClient with their own callback"] = function()
	local w, testing = with()
	local call, seen = w.env.Instance.new("RemoteFunction"), {}
	local anna, bob = testing.addPlayer("Anna"), testing.addPlayer("Bob")
	for _, player in { anna, bob } do
		testing.asPlayer(player, function()
			call.OnClientInvoke = function(what)
				return `{w.env.game.Players.LocalPlayer}:{what}`
			end
		end)
	end
	run(w, function()
		table.insert(seen, call:InvokeClient(bob, "a"))
		table.insert(seen, call:InvokeClient(anna, "b"))
	end)
	list(seen, "Bob:a Anna:b")
	same(w.env.game.Players.LocalPlayer, nil)
end

tests["those who came during a test leave after it, and the game goes on for a second"] = function()
	local w, testing, players = with()
	local env, seen, test = w.env, {}, nil :: any
	w.whose = function()
		return test
	end
	env.game.Players.PlayerRemoving:Connect(function(player)
		env.task.wait(0.5)
		table.insert(seen, `{player} saved`)
	end)
	testing.addPlayer("Stays")
	test = {}
	testing.addPlayer("Anna")
	testing.addPlayer("Bob")
	players.leave(test)
	list(seen, "Anna saved Bob saved")
	same(#env.game.Players:GetPlayers(), 1)
	local before = env.time()
	players.leave({})
	same(env.time(), before)
end

tests["the server can send a player away in the middle of their call"] = function()
	local w, testing = with()
	local env, seen = w.env, {}
	local call = env.Instance.new("RemoteFunction")
	call.OnServerInvoke = function(player)
		env.task.wait(1)
		player:Kick()
		return "gone"
	end
	local anna = testing.addPlayer("Anna")
	same(
		run(w, function()
			testing.asPlayer(anna, function()
				table.insert(seen, call:InvokeServer())
				env.task.wait(1)
				table.insert(seen, "the test goes on")
			end)
		end),
		"done"
	)
	list(seen, "gone the test goes on")
end

tests["wrong arguments, and Studio"] = function()
	local w, testing = with()
	local anna = testing.addPlayer("Anna")
	for text, work in
		{
			["addPlayer: the first argument must be the name of the player"] = function()
				testing.addPlayer()
			end,
			["addPlayer: the UserId must be a whole number"] = function()
				testing.addPlayer("Bob", 1.5)
			end,
			["asPlayer: the first argument must be a player"] = function()
				testing.asPlayer("Anna", print)
			end,
			["asPlayer: the second argument must be a function"] = function()
				testing.asPlayer(anna)
			end,
			["removePlayer: Anna cannot leave while the test runs as them"] = function()
				testing.asPlayer(anna, function()
					testing.removePlayer(anna)
				end)
			end,
		}
	do
		raises(work, text)
	end
	same(w.visits.is_here(anna), true)
	raises(function()
		make_players({}).testing.addPlayer("Anna")
	end, "addPlayer does not work in Roblox Studio")
end

return tests
