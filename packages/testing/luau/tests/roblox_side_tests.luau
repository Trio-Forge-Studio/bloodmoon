-- The world of a spec that runs as one side.

local help = require("./roblox_world")

local same, list, raises, run = help.same, help.list, help.raises, help.run
local tests = {}

local TREE = {
	name = "g",
	class = "DataModel",
	children = {
		{
			name = "ServerStorage",
			class = "ServerStorage",
			children = {
				{
					name = "Saves",
					class = "ModuleScript",
					source = "/saves",
					properties = { Tags = { Tags = { "t" } } },
				},
			},
		},
		{
			name = "ServerScriptService",
			class = "ServerScriptService",
			children = { { name = "main", class = "ModuleScript", source = "/main" } },
		},
	},
}

local function of(side: string, stands_in: string?): any
	local w =
		help.world(side == "client", { spec = { note = "THE NOTE", stands_in = stands_in or "ReplicatedStorage" } })
	w.build(TREE)
	return w
end

local function sent(w: any): { string }
	local env, seen = w.env, {}
	local event, call = env.Instance.new("RemoteEvent"), env.Instance.new("RemoteFunction")
	event.OnServerEvent:Connect(function(player, value)
		table.insert(seen, `{player} {value}`)
	end)
	event.OnClientEvent:Connect(function(value)
		table.insert(seen, value)
	end)
	call.OnServerInvoke = function(player, value)
		return `{player} {value}`
	end
	call.OnClientInvoke = function(value)
		return value
	end
	event:FireServer("up")
	event:FireAllClients("all")
	event:FireClient(env.game.Players:GetPlayers()[1], "one")
	run(w, function()
		table.insert(seen, call:InvokeServer("asked"))
		table.insert(seen, call:InvokeClient(env.game.Players:GetPlayers()[1], "answered"))
	end)
	return seen
end

tests["remotes go both ways for a spec of one side"] = function()
	for _, side in { "server", "client" } do
		list(sent(of(side)), "Player1 up all one Player1 asked answered")
	end
end

tests["a spec of one side runs in Studio, as that side"] = function()
	for _, side in { "server", "client" } do
		local service = of(side).env.game:GetService("RunService")
		same(service:IsServer(), side == "server")
		same(service:IsClient(), side == "client")
		same(service:IsStudio() and service:IsRunning() and not service:IsEdit(), true)
	end
end

tests["only a player's spec has a LocalPlayer"] = function()
	local own = of("client").env.game.Players.LocalPlayer
	same(own.Name, "Player1")
	same(own:FindFirstChild("PlayerGui") ~= nil, true)
	same(of("server").env.game.Players.LocalPlayer, nil)
	same(#of("server").env.game.Players:GetPlayers(), 0)
end

tests["what is not for a side says why the spec has it"] = function()
	local client, server = of("client").env.game, of("server").env.game
	raises(function()
		client:GetService("DataStoreService"):GetDataStore("a")
	end, "Data stores can only be accessed by game servers.\nTHE NOTE")
	raises(function()
		client:GetService("MemoryStoreService"):GetSortedMap("a")
	end, "MemoryStoreService must be called from server.\nTHE NOTE")
	raises(function()
		server:GetService("RunService").RenderStepped:Connect(print)
	end, "RenderStepped event can only be used from local scripts\nTHE NOTE")
	raises(function()
		server:GetService("RunService"):BindToRenderStep("a", 1, print)
	end, "RunService:BindToRenderStep can only be called from the client\nTHE NOTE")
	server:GetService("DataStoreService"):GetDataStore("a")
	client:GetService("RunService"):BindToRenderStep("a", 1, print)
end

tests["what only the server sees is there for a player, and empty"] = function()
	local w = of("client")
	local game = w.env.game
	same(#game:GetService("ServerStorage"):GetChildren() + #game.ServerScriptService:GetChildren(), 0)
	same(w.find_source("/saves"), nil)
	same(#game:GetService("CollectionService"):GetTagged("t"), 0)
	raises(function()
		return game.ServerStorage.Saves
	end, 'Saves is not a valid member of ServerStorage "ServerStorage"\nTHE NOTE')
	same(
		run(w, function()
			game.ServerStorage:WaitForChild("Saves")
		end),
		"stuck"
	)
	list(
		w.waiting(),
		'ServerStorage:WaitForChild("Saves") (empty, as this spec runs as a player: `// @test-side both` brings its content back)'
	)
	-- A test can put something there.
	w.env.Instance.new("Folder", game.ServerStorage).Name = "mine"
	same(game.ServerStorage.mine.ClassName, "Folder")

	local server = of("server")
	same(server.env.game.ServerStorage.Saves, server.find_source("/saves"))
	same(#server.env.game:GetService("CollectionService"):GetTagged("t"), 1)
end

tests["a player's spec that stands in a service of the server finds itself"] = function()
	local w = of("client", "ServerScriptService")
	same(w.env.game.ServerScriptService.main, w.find_source("/main"))
	same(#w.env.game.ServerStorage:GetChildren(), 0)
end

return tests
