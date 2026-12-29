-- BindableEvent, BindableFunction, and the remotes. All of a world is one tree on one computer: what a server sends reaches
-- a client only where the world is both, as a place open in Studio without playing is. What `asPlayer` starts runs at the
-- computer of that player, and what listens on the world's own side is at that of `client()`.

local copy = require("./copy")
local missing = require("./missing")

-- Stands for the client where nobody has joined.
local NOBODY = {}

-- An UnreliableRemoteEvent drops what has more bytes.
local MOST = 1000

-- parts: instances, clock, is_server, is_client, all(), client(), sender()
return function(parts: any)
	local instances, clock = parts.instances, parts.clock
	local is_server: boolean, is_client: boolean = parts.is_server, parts.is_client

	-- Of the code that asks.
	local function at_server(): boolean
		return is_server and clock.player() == nil
	end
	local function at_client(): boolean
		return is_client or clock.player() ~= nil
	end

	local function rethrow(thrown: any): any
		return thrown
	end

	-- Callbacks ---------------------------------------------------------------------------------------------------

	-- A callback runs where it was set. For a client each player has their own.
	type Callback = { work: any, player: any? }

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
			local player = clock.player()
			kept[name] = kept[name] or {}
			kept[name][player or NOBODY] = if work then { work = work, player = player } else nil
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

	local function own_callback(object: any, name: string): Callback?
		local all = instances.kept(object)[name]
		return all and (all[clock.player() or NOBODY] or all[NOBODY])
	end

	-- Calls what `find` gives, waiting until there is one, as Roblox does.
	local function invoke(
		object: any,
		name: string,
		find: () -> Callback?,
		there: copy.Way,
		back: copy.Way,
		...: any
	): ...any
		local found = find()
		while not found do
			local kept = instances.kept(object)
			kept.waiting = kept.waiting or {}
			table.insert(kept.waiting, coroutine.running())
			clock.sleeps(`{object:GetFullName()}.{name} to be set`)
			coroutine.yield()
			found = find()
		end
		local callback = found :: Callback
		if callback.player == clock.player() then
			return copy.values(back, callback.work(copy.values(there, ...)))
		end
		return copy.values(back, clock.within(callback.player, rethrow, callback.work, copy.values(there, ...)))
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
				return invoke(self, "OnInvoke", function()
					return own_callback(self, "OnInvoke")
				end, "near", "near", ...)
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

	-- Who hears what comes to the computer of `player`: what `asPlayer` has started there, and the world's own side when it is
	-- the one of `client()`. Without a player it is the world's own side alone.
	local function at_computer(player: any): (any) -> boolean
		local is_own = player == NOBODY or player == parts.client()
		return function(owner: any): boolean
			return owner.player == player or (is_own and owner.player == nil)
		end
	end

	-- What comes before anybody listens is kept, and given to the first who does. `to` is the player a client's event goes to.
	local function send(object: any, event: string, to: any, ...: any)
		local way: copy.Way = if to then "client" else "far"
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
		local hears = if to then at_computer(to) else nil
		if instances.listeners(found, hears) > 0 then
			instances.fire_for(found, hears, table.unpack(given, 1, given.n))
			return
		end
		local kept = instances.kept(object)
		kept[event] = kept[event] or {}
		table.insert(kept[event], { to = to, given = given })
	end

	-- Gives a new listener what came before.
	local function opened(object: any, event: string)
		local kept = instances.kept(object)
		local early = kept[event]
		kept[event] = nil
		local found = instances.event(object, event)
		for _, one in early or {} do
			local hears = if one.to then at_computer(one.to) else nil
			if instances.listeners(found, hears) > 0 then
				instances.fire_for(found, hears, table.unpack(one.given, 1, one.given.n))
			else
				kept[event] = kept[event] or {}
				table.insert(kept[event], one)
			end
		end
	end

	local function guard(allowed: () -> boolean, side: string, event: string)
		return function()
			only(allowed(), side, event, "used on")
		end
	end

	for _, class in { "RemoteEvent", "UnreliableRemoteEvent" } do
		instances.define(class, {
			methods = {
				FireServer = function(self: any, ...: any)
					self_of(self, class, "FireServer")
					only(at_client(), "client", "FireServer", "called from")
					check_there(self, "FireServer")
					if is_server then
						send(self, "OnServerEvent", nil, parts.sender(), ...)
					end
				end,
				FireClient = function(self: any, player: any, ...: any)
					self_of(self, class, "FireClient")
					only(at_server(), "server", "FireClient", "called from")
					check_player(player, "FireClient")
					if not is_lost(self, "FireClient") and is_client then
						send(self, "OnClientEvent", player, ...)
					end
				end,
				FireAllClients = function(self: any, ...: any)
					self_of(self, class, "FireAllClients")
					only(at_server(), "server", "FireAllClients", "called from")
					if not is_lost(self, "FireAllClients") and is_client then
						local all = parts.all()
						for _, player in if #all > 0 then all else { NOBODY } do
							send(self, "OnClientEvent", player, ...)
						end
					end
				end,
			},
			guard = {
				OnServerEvent = guard(at_server, "server", "OnServerEvent"),
				OnClientEvent = guard(at_client, "client", "OnClientEvent"),
			},
			opened = {
				OnServerEvent = function(object: any)
					opened(object, "OnServerEvent")
				end,
				OnClientEvent = function(object: any)
					opened(object, "OnClientEvent")
				end,
			},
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
				only(at_client(), "client", "InvokeServer", "called from")
				check_there(self, "InvokeServer")
				if not is_server then
					unanswered(self, "InvokeServer")
				end
				return invoke(self, "OnServerInvoke", function()
					return own_callback(self, "OnServerInvoke")
				end, "far", "client", parts.sender(), ...)
			end,
			InvokeClient = function(self: any, player: any, ...: any): ...any
				self_of(self, "RemoteFunction", "InvokeClient")
				only(at_server(), "server", "InvokeClient", "called from")
				check_player(player, "InvokeClient")
				if copy.is_hidden(self) or not is_client then
					unanswered(self, "InvokeClient")
				end
				return invoke(self, "OnClientInvoke", function()
					local all = instances.kept(self).OnClientInvoke
					return all and (all[player] or (player == parts.client() and all[NOBODY]) or nil)
				end, "client", "far", ...)
			end,
		},
		callback = {
			OnServerInvoke = function(object: any, work: any)
				only(at_server(), "server", "OnServerInvoke", "set on")
				set_callback("OnServerInvoke")(object, work)
			end,
			OnClientInvoke = function(object: any, work: any)
				only(at_client(), "client", "OnClientInvoke", "set on")
				set_callback("OnClientInvoke")(object, work)
			end,
		},
	})
end
