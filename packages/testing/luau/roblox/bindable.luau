-- BindableEvent, BindableFunction, and the remotes. All of a world is one tree on one computer: what a server sends reaches
-- a client only where the world is both, as a place open in Studio without playing is.

local copy = require("./copy")
local missing = require("./missing")

-- An UnreliableRemoteEvent drops what has more bytes.
local MOST = 1000

-- parts: instances, clock, is_server, is_client, client(), sender()
return function(parts: any)
	local instances, clock = parts.instances, parts.clock
	local is_server: boolean, is_client: boolean = parts.is_server, parts.is_client

	-- Callbacks ---------------------------------------------------------------------------------------------------

	local function set_callback(name: string)
		return function(object: any, given: any)
			local work = given
			if given ~= nil and type(given) ~= "function" then
				-- Roblox takes it without a word.
				work = function()
					missing.raise(`Calling a {name} that is no function`, nil, 0)
				end
			end
			local kept = instances.kept(object)
			kept[name] = work
			local waiting = kept.waiting
			if work and waiting then
				kept.waiting = nil
				for _, thread in waiting do
					if coroutine.status(thread) == "suspended" then
						clock.resume(thread)
					end
				end
			end
		end
	end

	-- Calls it, waiting until there is one, as Roblox does.
	local function invoke(object: any, name: string, there: copy.Way, back: copy.Way, ...: any): ...any
		local kept = instances.kept(object)
		while kept[name] == nil do
			kept.waiting = kept.waiting or {}
			table.insert(kept.waiting, coroutine.running())
			clock.sleeps(`{object:GetFullName()}.{name} to be set`)
			coroutine.yield()
		end
		return copy.values(back, kept[name](copy.values(there, ...)))
	end

	-- Bindables ---------------------------------------------------------------------------------------------------

	local function self_of(object: any, class: string, method: string)
		if not instances.is_instance(object) or not instances.is_a(object, class) then
			error(`Expected ':' not '.' calling member function {method}`, 0)
		end
	end

	instances.define("BindableEvent", {
		methods = {
			Fire = function(self: any, ...: any)
				self_of(self, "BindableEvent", "Fire")
				instances.fire(self, "Event", copy.values("near", ...))
			end,
		},
	})
	instances.define("BindableFunction", {
		methods = {
			Invoke = function(self: any, ...: any): ...any
				self_of(self, "BindableFunction", "Invoke")
				return invoke(self, "OnInvoke", "near", "near", ...)
			end,
		},
		callback = { OnInvoke = set_callback("OnInvoke") },
	})

	-- Remotes -----------------------------------------------------------------------------------------------------

	local function only(allowed: boolean, side: string, name: string, how: string)
		if not allowed then
			error(`{name} can only be {how} the {side}`, 0)
		end
	end

	local function check_player(player: any, method: string)
		if not instances.is_instance(player) or not instances.is_a(player, "Player") then
			error(`{method}: player argument must be a Player object`, 0)
		end
	end

	-- A client never sees a remote in ServerStorage, so its code cannot have it to send with.
	local function check_there(object: any, method: string)
		if copy.is_hidden(object) then
			error(`{method}: {object:GetFullName()} does not exist on a client. Put it in ReplicatedStorage`, 0)
		end
	end

	-- A server can send with such a one, and nobody gets it. Roblox says nothing.
	local function is_lost(object: any, method: string): boolean
		if copy.is_hidden(object) then
			clock.say(
				`{method}: nobody gets this, as {object:GetFullName()} does not exist on a client. Put it in ReplicatedStorage`
			)
			return true
		end
		return false
	end

	-- What comes before anybody listens is kept, and given to the first who does.
	local function send(object: any, event: string, ...: any)
		local way: copy.Way = if event == "OnClientEvent" then "client" else "far"
		local given = table.pack(copy.values(way, ...))
		if instances.is_a(object, "UnreliableRemoteEvent") then
			local size = 0
			for at = 1, given.n do
				size += copy.least_size(given[at])
			end
			if size > MOST then
				return
			end
		end
		local found = instances.event(object, event)
		if instances.listeners(found) > 0 then
			instances.fire(object, event, table.unpack(given, 1, given.n))
			return
		end
		local kept = instances.kept(object)
		kept[event] = kept[event] or {}
		table.insert(kept[event], given)
	end

	local function opened(event: string)
		return function(object: any)
			local kept = instances.kept(object)
			local early = kept[event]
			kept[event] = nil
			for _, args in early or {} do
				instances.fire(object, event, table.unpack(args, 1, args.n))
			end
		end
	end

	local function guard(allowed: boolean, side: string, event: string)
		return function()
			only(allowed, side, event, "used on")
		end
	end

	for _, class in { "RemoteEvent", "UnreliableRemoteEvent" } do
		instances.define(class, {
			methods = {
				FireServer = function(self: any, ...: any)
					self_of(self, class, "FireServer")
					only(is_client, "client", "FireServer", "called from")
					check_there(self, "FireServer")
					if is_server then
						send(self, "OnServerEvent", parts.sender(), ...)
					end
				end,
				FireClient = function(self: any, player: any, ...: any)
					self_of(self, class, "FireClient")
					only(is_server, "server", "FireClient", "called from")
					check_player(player, "FireClient")
					if not is_lost(self, "FireClient") and is_client and player == parts.client() then
						send(self, "OnClientEvent", ...)
					end
				end,
				FireAllClients = function(self: any, ...: any)
					self_of(self, class, "FireAllClients")
					only(is_server, "server", "FireAllClients", "called from")
					if not is_lost(self, "FireAllClients") and is_client then
						send(self, "OnClientEvent", ...)
					end
				end,
			},
			guard = {
				OnServerEvent = guard(is_server, "server", "OnServerEvent"),
				OnClientEvent = guard(is_client, "client", "OnClientEvent"),
			},
			opened = { OnServerEvent = opened("OnServerEvent"), OnClientEvent = opened("OnClientEvent") },
		})
	end

	-- Nobody is there to answer: the thread sleeps, and the runner says for what.
	local function unanswered(object: any, method: string): never
		clock.sleeps(`{object:GetFullName()}:{method}(), which no other computer answers`)
		return coroutine.yield() :: never
	end

	instances.define("RemoteFunction", {
		methods = {
			InvokeServer = function(self: any, ...: any): ...any
				self_of(self, "RemoteFunction", "InvokeServer")
				only(is_client, "client", "InvokeServer", "called from")
				check_there(self, "InvokeServer")
				if not is_server then
					unanswered(self, "InvokeServer")
				end
				return invoke(self, "OnServerInvoke", "far", "client", parts.sender(), ...)
			end,
			InvokeClient = function(self: any, player: any, ...: any): ...any
				self_of(self, "RemoteFunction", "InvokeClient")
				only(is_server, "server", "InvokeClient", "called from")
				check_player(player, "InvokeClient")
				if copy.is_hidden(self) or not (is_client and player == parts.client()) then
					unanswered(self, "InvokeClient")
				end
				return invoke(self, "OnClientInvoke", "client", "far", ...)
			end,
		},
		callback = {
			OnServerInvoke = function(object: any, work: any)
				only(is_server, "server", "OnServerInvoke", "set on")
				set_callback("OnServerInvoke")(object, work)
			end,
			OnClientInvoke = function(object: any, work: any)
				only(is_client, "client", "OnClientInvoke", "set on")
				set_callback("OnClientInvoke")(object, work)
			end,
		},
	})
end
