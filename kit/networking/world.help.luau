-- A game to test networking in: a server and clients, each with the module loaded apart as in Roblox, and stand-ins for
-- what it uses of Roblox. Nothing happens by itself: `world.step()` makes a frame, and the clock only moves then.
-- What is sent arrives in the next frame, copied as Roblox copies it.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local roblox = require("@lune/roblox")

local Instance = {}
Instance.__index = function(self, key)
	return self._own[key] or Instance[key]
end
Instance.__tostring = function(self)
	return self._own.Name
end

local function instance(class: string, name: string?): any
	return setmetatable({ _own = { ClassName = class, Name = name or class, children = {} } }, Instance)
end

local function isInstance(value: any): boolean
	return type(value) == "table" and getmetatable(value) == Instance
end

function Instance.IsA(self: any, class: string): boolean
	return class == self.ClassName or class == "Instance" or class == "BasePart" and self.ClassName == "Part"
end

local function typeOf(value: any): string
	return if isInstance(value) then "Instance" else typeof(value)
end

return function(source: string, promise: string, code: string, names: { string }, playerCount: number?, options: any): any
	local world = {
		time = 1000,
		-- Every call of a remote: { from, to, bytes, data, beside, isUnreliable }.
		calls = {},
		-- What the output of Roblox would show, by who wrote it.
		errors = {},
		warnings = {},
		printed = {},
		clients = {},
	}
	options = options or {}
	local deferred, delayed, wire = {}, {}, {}
	local remotes = {}
	local settle

	---- Threads

	local function resume(thread, ...)
		if coroutine.status(thread) ~= "suspended" then
			return
		end
		local ok, why = coroutine.resume(thread, ...)
		if not ok then
			table.insert(world.errors, tostring(why))
		end
	end
	local function threadOf(what: any)
		return if type(what) == "thread" then what else coroutine.create(what)
	end
	local task = {
		spawn = function(what, ...)
			local thread = threadOf(what)
			resume(thread, ...)
			return thread
		end,
		defer = function(what, ...)
			local thread = threadOf(what)
			table.insert(deferred, { thread, ... })
			return thread
		end,
		delay = function(seconds, what, ...)
			local thread = threadOf(what)
			table.insert(delayed, { at = world.time + seconds, thread = thread, args = table.pack(...) })
			return thread
		end,
		cancel = function(thread)
			assert(coroutine.status(thread) == "suspended", "cannot cancel this thread")
			coroutine.close(thread)
		end,
		wait = function(seconds)
			table.insert(delayed, { at = world.time + (seconds or 0), thread = coroutine.running(), args = table.pack(seconds) })
			return coroutine.yield()
		end,
	}
	world.task = task

	function settle()
		local rounds = 0
		while #deferred > 0 do
			rounds += 1
			assert(rounds < 100, "threads defer each other without end")
			local now = deferred
			deferred = {}
			for _, one in now do
				resume(table.unpack(one))
			end
		end
	end
	world.settle = settle

	local function signal()
		local self = { listeners = {} }
		function self.Connect(_, listener)
			table.insert(self.listeners, listener)
			return { Disconnect = function() table.remove(self.listeners, table.find(self.listeners, listener)) end }
		end
		function self.fire(...)
			for _, listener in table.clone(self.listeners) do
				task.spawn(listener, ...)
			end
		end
		return self
	end

	---- The wire

	-- An instance that the other side does not have arrives as nothing.
	local function copied(value: any, to: any): any
		if type(value) == "buffer" then
			return buffer.fromstring(buffer.tostring(value))
		elseif isInstance(value) then
			return if value._own.only == nil or value._own.only == to then value else nil
		elseif type(value) == "table" then
			local out = {}
			for key, one in value do
				out[key] = copied(one, to)
			end
			return out
		elseif type(value) == "function" or type(value) == "thread" then
			return nil
		end
		return value
	end

	-- A remote keeps what comes until somebody connects.
	local function arrive(side, event, ...)
		local box = side.boxes[event]
		if #box.signal.listeners == 0 then
			table.insert(box.kept, table.pack(...))
		else
			box.signal.fire(...)
		end
	end
	local function fire(from, to, event, ...)
		local data, beside = ...
		local bytes = if type(data) == "buffer" then buffer.len(data) else 0
		local isUnreliable = event == "unreliable"
		table.insert(world.calls, { from = from, to = to, bytes = bytes, data = data, beside = beside, isUnreliable = isUnreliable })
		if isUnreliable and (bytes + 10 * #(beside or {}) > 1000 or world.isLossy) then
			return
		end
		for _, side in if to == "all" then world.clients elseif to == "server" then { world.server } else { to } do
			local args = table.pack(...)
			for i = 1, args.n do
				args[i] = copied(args[i], if side == world.server then "server" else side.player)
			end
			table.insert(wire, function()
				if side == world.server then
					if from.player.Parent ~= nil then
						arrive(side, event, from.player, table.unpack(args, 1, args.n))
					end
				else
					arrive(side, event, table.unpack(args, 1, args.n))
				end
			end)
		end
	end

	-- A remote as one side sees it.
	local function remoteOf(side, name: string, event: string)
		local self = { Name = name }
		local box = side.boxes[event]
		local connected = {
			Connect = function(_, listener)
				local connection = box.signal:Connect(listener)
				local kept = box.kept
				box.kept = {}
				for _, args in kept do
					task.defer(listener, table.unpack(args, 1, args.n))
				end
				return connection
			end,
		}
		if side == world.server then
			self.OnServerEvent = connected
			function self.FireClient(_, player, ...)
				assert(isInstance(player), "FireClient needs a player")
				for _, client in world.clients do
					if client.player == player then
						fire(side, client, event, ...)
					end
				end
			end
			function self.FireAllClients(_, ...)
				fire(side, "all", event, ...)
			end
		else
			self.OnClientEvent = connected
			function self.FireServer(_, ...)
				fire(side, "server", event, ...)
			end
		end
		return self
	end

	---- The sides

	local players = instance("Players")
	local removing = signal()

	local function newSide(player: any): any
		local side = {
			player = player,
			boxes = { reliable = { signal = signal(), kept = {} }, unreliable = { signal = signal(), kept = {} } },
			heartbeat = signal(),
			waiting = {},
		}
		local isServer = player == nil
		local storage = {}
		local function childOf(name)
			local remote = remotes[name]
			if remote == nil or not isServer and not remote.isThere then
				return nil
			end
			local self = remoteOf(side, name, "reliable")
			function self.WaitForChild(_, child)
				assert(child == "Unreliable" and remote.hasUnreliable)
				return remoteOf(side, child, "unreliable")
			end
			return self
		end
		function storage.WaitForChild(_, name, seconds)
			local found = childOf(name)
			if found then
				return found
			end
			table.insert(side.waiting, { thread = coroutine.running(), find = function() return childOf(name) end, till = world.time + (seconds or math.huge) })
			return coroutine.yield()
		end
		function storage.FindFirstChild(_, name)
			return childOf(name)
		end
		function storage.GetChildren()
			local out = {}
			for name in remotes do
				table.insert(out, childOf(name))
			end
			return out
		end
		local services = {
			RunService = {
				IsRunning = function() return not options.isEditing end,
				IsServer = function() return isServer end,
				Heartbeat = side.heartbeat,
			},
			ReplicatedStorage = storage,
			Players = {
				PlayerRemoving = removing,
				GetPlayers = function()
					local out = {}
					for _, client in world.clients do
						table.insert(out, client.player)
					end
					return out
				end,
			},
		}
		local env = {
			game = { GetService = function(_, name) return assert(services[name], name) end },
			Instance = {
				new = function(class)
					assert(isServer, "a client makes no remotes")
					local self = if class == "RemoteEvent" then remoteOf(side, class, "reliable") else remoteOf(side, class, "unreliable")
					return setmetatable({}, {
						__index = self,
						__newindex = function(_, key, value)
							self[key] = value
							if key == "Parent" and class == "RemoteEvent" then
								assert(value == storage)
								remotes[self.Name] = { hasUnreliable = self.hasUnreliable }
							elseif key == "Parent" then
								value.hasUnreliable = true
							end
						end,
					})
				end,
			},
			task = task,
			typeof = typeOf,
			warn = function(...)
				table.insert(world.warnings, table.concat({ ... }, " "))
			end,
			os = { clock = function() return world.time end },
		}
		for _, name in { "math", "buffer", "table", "string", "bit32", "coroutine", "debug", "pcall", "xpcall", "error", "assert", "type", "next", "tostring", "tonumber", "select", "setmetatable", "getmetatable", "rawget", "rawset", "pairs", "ipairs", "unpack", "newproxy" } do
			env[name] = (getfenv() :: any)[name]
		end
		env.unpack = table.unpack
		env.print = function(...)
			local parts = {}
			for i = 1, select("#", ...) do
				table.insert(parts, tostring((select(i, ...))))
			end
			table.insert(world.printed, table.concat(parts, " "))
		end
		local function loaded(text, name)
			return luau.load(text, { debugName = name, environment = env, injectGlobals = false })()
		end
		-- The compiler puts the messages of the game there.
		local list = {}
		for i, name in names do
			list[i] = string.format("%q", name)
		end
		local own = `local function messages(): (string, \{ string })\n\treturn "{if player and options.clientCode then options.clientCode else code}", \{ {table.concat(list, ", ")} }\nend\n`
		local text, count = string.gsub(fs.readFile(source), "local function messages%(.-\nend\n", function() return own end)
		assert(count == 1)
		local functions = {}
		for name in string.gmatch(text, "\nlocal function ([%w_]+)") do
			table.insert(functions, `{name} = {name}`)
		end
		side.net = loaded(`{text}\nreturn \{ state = state, {table.concat(functions, ", ")} }`, "networking")
		side.Promise = loaded(fs.readFile(promise), "Promise")
		-- Runs what the compiler wrote for a file, which imports the library.
		function side.run(luauText: string): any
			for _, name in { "Vector3", "CFrame", "Enum", "Color3" } do
				env[name] = roblox[name]
			end
			env.script = {}
			env.game.PlaceId = 0
			env.TS = {
				Promise = side.Promise,
				async = function(f)
					return function(...)
						local args = table.pack(...)
						return side.Promise.new(function(resolve)
							resolve(f(table.unpack(args, 1, args.n)))
						end)
					end
				end,
				await = function(promised)
					local ok, value = promised:await()
					assert(ok, value)
					return value
				end,
				import = function(...)
					local path = { ... }
					if path[#path] == "networking" then
						return side.net
					end
					assert(path[#path] == "bloodmoon")
					local text = fs.readFile((string.gsub(source, "networking/init.luau$", "init.luau")))
					local given = {}
					for name in string.gmatch(text, "\nlocal function ([%w_]+)") do
						table.insert(given, `{name} = {name}`)
					end
					return loaded(`{text}\nreturn \{ {table.concat(given, ", ")} }`, "bloodmoon")
				end,
			}
			return loaded(luauText, "game")
		end
		return side
	end

	function world.join(): any
		local player = instance("Player", `Player{#world.clients + 1}`)
		player._own.Parent = players
		local client = newSide(player)
		table.insert(world.clients, client)
		return client
	end

	-- `during` runs when the game has heard that the player leaves, who is still there.
	function world.leave(client, during: (() -> ())?)
		removing.fire(client.player)
		if during then
			during()
		end
		client.player._own.Parent = nil
		table.remove(world.clients, table.find(world.clients, client))
	end

	-- An instance that all have, or only this side.
	function world.part(class: string, only: any): any
		local part = instance(class)
		part._own.only = if only == nil then nil elseif only == world.server then "server" else only.player
		return part
	end

	-- What a client of a cheater can do: call the remote with anything.
	function world.cheat(client, ...)
		fire(client, "server", "reliable", ...)
	end

	function world.step(count: number?, seconds: number?)
		for _ = 1, count or 1 do
			world.time += seconds or 1 / 60
			table.sort(delayed, function(a, b) return a.at < b.at end)
			while delayed[1] and delayed[1].at <= world.time do
				local one = table.remove(delayed, 1)
				resume(one.thread, table.unpack(one.args, 1, one.args.n))
			end
			settle()
			local arrived = wire
			wire = {}
			for _, remote in remotes do
				remote.isThere = true
			end
			local sides = table.clone(world.clients)
			table.insert(sides, 1, world.server)
			for _, side in sides do
				local waiting = side.waiting
				side.waiting = {}
				for _, one in waiting do
					local found = one.find()
					if found or one.till <= world.time then
						resume(one.thread, found)
					else
						table.insert(side.waiting, one)
					end
				end
			end
			for _, deliver in arrived do
				deliver()
				settle()
			end
			for _, side in sides do
				side.heartbeat.fire(seconds or 1 / 60)
			end
			settle()
		end
	end

	-- The library loaded once more on the server, as in an `Actor`.
	function world.again(): any
		return newSide(nil)
	end

	world.typeof = typeOf
	world.server = newSide(nil)
	for _ = 1, playerCount or 1 do
		world.join()
	end
	return world
end
