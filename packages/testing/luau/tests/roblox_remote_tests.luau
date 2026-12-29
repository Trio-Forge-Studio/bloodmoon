-- BindableEvent, BindableFunction and the remotes.

local help = require("./roblox_world")

local same, list, raises, run, world = help.same, help.list, help.raises, help.run, help.world
local tests = {}

local function both(): any
	return world(false, { is_client = true })
end

tests["a bindable gives a copy without metatable"] = function()
	local event = world().env.Instance.new("BindableEvent")
	local sent, got = setmetatable({ a = 1, f = print }, { __index = { b = 2 } }), nil :: any
	event.Event:Connect(function(value, ...)
		got = value
		same(select("#", ...), 2)
	end)
	event:Fire(sent, nil, nil)
	same(got ~= sent, true)
	same(got.a, 1)
	same(got.b, nil)
	same(got.f, print)
	event:Fire({ [2] = "two", [5] = "five" }, nil, nil)
	same(got["5"], "five")
	same(got[5], nil)
	event:Fire({ "one", key = "lost" }, nil, nil)
	same(got[1], "one")
	same(got.key, nil)
	raises(function()
		event:Fire({ [true] = 1 })
	end, "Invalid table key type used")
	raises(function()
		local loop: any = {}
		loop.loop = loop
		event:Fire(loop)
	end, "tables cannot be cyclic")
end

tests["Invoke gives what the callback returns, and its error"] = function()
	local call = world().env.Instance.new("BindableFunction")
	call.OnInvoke = function(a, b)
		if a == nil then
			error("no a", 0)
		end
		return a + b, "x"
	end
	local sum, text = call:Invoke(1, 2)
	same(sum, 3)
	same(text, "x")
	raises(function()
		call:Invoke()
	end, "no a")
	raises(function()
		return call.OnInvoke
	end, "OnInvoke is a callback member of BindableFunction; you can only set the callback value, get is not available")
	-- Roblox takes this. What it does when it is called nobody has asked.
	call.OnInvoke = 1
	raises(function()
		call:Invoke()
	end, "Calling a OnInvoke that is no function does not exist in bloodmoon test")
end

tests["Invoke waits for the callback"] = function()
	local w = world()
	local call, got = w.env.Instance.new("BindableFunction"), nil
	w.env.task.delay(2, function()
		call.OnInvoke = function(value)
			w.env.task.wait(1)
			return value
		end
	end)
	same(
		run(w, function()
			got = call:Invoke("late")
		end),
		"done"
	)
	same(got, "late")
end

tests["Invoke without callback is stuck and says why"] = function()
	local w = world()
	local call = w.env.Instance.new("BindableFunction")
	same(
		run(w, function()
			call:Invoke()
		end),
		"stuck"
	)
	list(w.waiting(), "Function.OnInvoke to be set")
end

tests["each side has its own half of a remote"] = function()
	local server = world().env.Instance.new("RemoteEvent")
	raises(function()
		server:FireServer()
	end, "FireServer can only be called from the client")
	raises(function()
		server.OnClientEvent:Connect(print)
	end, "OnClientEvent can only be used on the client")
	raises(function()
		server:FireClient(server)
	end, "FireClient: player argument must be a Player object")
	server:FireAllClients(1)
	local client = world(true).env.Instance.new("RemoteEvent")
	raises(function()
		client:FireAllClients()
	end, "FireAllClients can only be called from the server")
	raises(function()
		client.OnServerEvent:Connect(print)
	end, "OnServerEvent can only be used on the server")
	client:FireServer(1)
end

tests["where a world is both sides a remote reaches it"] = function()
	local env = both().env
	local event, seen = env.Instance.new("RemoteEvent"), {}
	event.OnServerEvent:Connect(function(player, value)
		table.insert(seen, `{player} {value}`)
	end)
	event:FireServer("up")
	event.OnClientEvent:Connect(function(value, work)
		table.insert(seen, `{value} {work}`)
	end)
	event:FireAllClients("down", print)
	list(seen, "Player1 up down nil")
end

tests["what is sent to the server comes from a player"] = function()
	local w = both()
	local env, seen = w.env, {}
	local Players = env.game:GetService("Players")
	Players.PlayerAdded:Connect(function(player)
		table.insert(seen, `{player} joins`)
	end)
	local event = env.Instance.new("RemoteEvent")
	event.OnServerEvent:Connect(function(player, value)
		table.insert(seen, `{player} {value}`)
		event:FireClient(player, "back")
	end)
	event.OnClientEvent:Connect(function(value)
		table.insert(seen, value)
	end)
	same(#Players:GetPlayers(), 0)
	event:FireServer(1)
	event:FireServer(2)
	list(seen, "Player1 joins Player1 1 back Player1 2 back")
	list(Players:GetPlayers(), "Player1")
	same(Players.LocalPlayer, nil)
	same(Players:GetPlayers()[1].UserId, -1)
end

tests["the first player there is sends to the server"] = function()
	local w = both()
	local ada, bob = w.add_player("ada", 1), w.add_player("bob", 2)
	local event, seen = w.env.Instance.new("RemoteEvent"), {}
	event.OnServerEvent:Connect(function(player)
		table.insert(seen, player)
	end)
	event.OnClientEvent:Connect(function(value)
		table.insert(seen, value)
	end)
	event:FireServer()
	event:FireClient(ada, "to ada")
	event:FireClient(bob, "to bob")
	list(seen, "ada to ada")
end

tests["a remote that only the server has reaches no client"] = function()
	for _, name in { "ServerStorage", "ServerScriptService" } do
		local w = both()
		local env, seen = w.env, {}
		local folder = env.Instance.new("Folder", env.game:GetService(name))
		local event = env.Instance.new("RemoteEvent", folder)
		event.OnClientEvent:Connect(function()
			table.insert(seen, "client")
		end)
		event.OnServerEvent:Connect(function()
			table.insert(seen, "server")
		end)
		event:FireAllClients()
		event:FireClient(w.add_player(), 1)
		list(seen, "")
		same(#w.said, 2)
		same(
			w.said[1],
			`error: FireAllClients: nobody gets this, as {name}.Folder.RemoteEvent does not exist on a client. Put it in ReplicatedStorage`
		)
		raises(function()
			event:FireServer()
		end, `FireServer: {name}.Folder.RemoteEvent does not exist on a client. Put it in ReplicatedStorage`)
		local call = env.Instance.new("RemoteFunction", folder)
		raises(function()
			call:InvokeServer()
		end, `InvokeServer: {name}.Folder.RemoteFunction does not exist on a client`)
		-- Where a client finds it, all is well.
		event.Parent = env.game:GetService("ReplicatedStorage")
		event:FireAllClients()
		event:FireServer()
		list(seen, "client server")
	end
end

tests["what a remote brings early waits for the first who listens"] = function()
	local w = both()
	local event, seen = w.env.Instance.new("RemoteEvent"), {}
	event:FireAllClients(1)
	event:FireAllClients(2)
	event.OnClientEvent:Connect(function(value)
		table.insert(seen, value)
	end)
	event.OnClientEvent:Connect(function()
		table.insert(seen, "second")
	end)
	list(seen, "1 2")
	local got
	event:FireServer("x")
	run(w, function()
		got = select(2, event.OnServerEvent:Wait())
	end)
	same(got, "x")
end

tests["a RemoteFunction answers where the world is both sides"] = function()
	local call = both().env.Instance.new("RemoteFunction")
	call.OnServerInvoke = function(player, value)
		return player, value * 2
	end
	local player, twice = call:InvokeServer(4)
	same(player.Name, "Player1")
	same(twice, 8)
end

tests["a RemoteFunction on one side alone is stuck and says why"] = function()
	local w = world(true)
	local call = w.env.Instance.new("RemoteFunction")
	same(
		run(w, function()
			call:InvokeServer()
		end),
		"stuck"
	)
	list(w.waiting(), "RemoteFunction:InvokeServer(), which no other computer answers")
end

tests["a client gets nil for what only the server has"] = function()
	local w = both()
	local env, seen = w.env, {}
	local event = env.Instance.new("RemoteEvent")
	local hidden = env.Instance.new("Part", env.game:GetService("ServerStorage"))
	local shown = env.Instance.new("Part", env.game:GetService("ReplicatedStorage"))
	event.OnClientEvent:Connect(function(...)
		table.insert(seen, table.pack(...))
	end)
	event:FireAllClients(hidden, shown, { part = hidden, 1 })
	same(seen[1].n, 3)
	same(seen[1][1], nil)
	same(seen[1][2], shown)
	event:FireAllClients({ part = hidden, name = "x" })
	same(seen[2][1].part, nil)
	same(seen[2][1].name, "x")

	local call = env.Instance.new("RemoteFunction")
	call.OnServerInvoke = function()
		return hidden, shown
	end
	local first, second = call:InvokeServer()
	same(first, nil)
	same(second, shown)
end

tests["an unreliable event drops what is over 1000 bytes"] = function()
	local env, seen = both().env, {}
	for _, class in { "UnreliableRemoteEvent", "RemoteEvent" } do
		local event = env.Instance.new(class)
		event.OnClientEvent:Connect(function(text)
			table.insert(seen, #text)
		end)
		event:FireAllClients(string.rep("a", 900))
		event:FireAllClients(string.rep("a", 900), { more = buffer.create(200) })
	end
	list(seen, "900 900 900")
end

tests["a function as a key becomes a text in a bindable"] = function()
	local call = both().env.Instance.new("BindableFunction")
	call.OnInvoke = function(given)
		return type((next(given)))
	end
	same(call:Invoke({ [print] = 1 }), "string")
end

return tests
