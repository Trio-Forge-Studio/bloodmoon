-- The source of `bloodmoon/networking`. It only declares functions, as every module of the library, and `state`, which
-- the first message of the game fills. After a change, run `node kit/write.mjs`.
--
-- What the compiler gives for the type of a message, the same as for `toBuffer` and `fromBuffer`:
--   size   how many bytes a value takes: a number, or a function `size(value, level)` when that depends on the value.
--   write(data, at, value, level, beside) -> at   packs a value from `at` on, and adds its instances to the list `beside`.
--     A value that does not fit is an error, `level` functions up.
--   read(data, at, depth, beside) -> at, value   reads it again, or gives `nil` and the reason. It takes the next instances of
--     `beside`, after `beside.at`. One that is not there or of another class only sets `beside.wrong`, as the reader still
--     knows where the next message begins.
-- All three are `nil` for a message without a value.
--
-- One call of a remote has a buffer and the instances beside it. In the buffer, message by message: the number of the
-- message, one byte, or two in a game with more than 255; for a request, two bytes that say which question it is; for
-- its answer one more, 0 when a value follows; then the value.
local state = {}

-- The code and the names of all messages in the game. The compiler puts them here, sorted, so that the number of a
-- message is the same on both sides whatever they load first.
local function messages(): (string, { string })
	return "", {}
end

-- Messages that wait for the end of the frame, or `state.one`, a single message.
local function newPacket()
	return { data = buffer.create(256), at = 0, beside = {}, full = {} }
end

-- Who is at the other end: a player, or the server.
local function newPeer(player: Player?)
	return {
		player = player,
		packet = newPacket(),
		unreliable = newPacket(),
		-- Whether `packet` has all messages of this frame, also those to everybody.
		isApart = false,
		-- For each message with a limit: how many may still come, and when that was so.
		left = {},
		counted = {},
		-- How many messages wait for somebody to listen.
		waiting = 0,
		-- Calls with a message whose file was not loaded yet, and those that came after them.
		held = nil,
		heldSize = 0,
	}
end

-- What is known of a player. Nothing of one who left.
local function peerOf(player: Player)
	local peer = state.peers[player]
	if peer == nil and player.Parent ~= nil then
		peer = newPeer(player)
		state.peers[player] = peer
	end
	return peer
end

local function forget(player: Player)
	state.peers[player] = nil
	state.holding[player] = nil
	for _, message in state.messages do
		local waiting = message.waiting or {}
		for i = #waiting, 1, -1 do
			if waiting[i].peer.player == player then
				table.remove(waiting, i)
			end
		end
	end
end

-- Says that something was dropped which came from `peer`.
local function refuse(peer, reason: string, name: string?)
	if peer.player == nil then
		warn(`bloodmoon/networking: dropped what the server sent: {if name then `{name}: ` else ""}{reason}`)
		return
	end
	for _, listener in state.refused do
		task.spawn(listener, peer.player, reason, name)
	end
end

---- Sending

-- What `packet` has, to give to a remote. After that it is empty.
local function taken(packet): (buffer, { Instance }?)
	local data = buffer.create(packet.at)
	buffer.copy(data, 0, packet.data, 0, packet.at)
	packet.at = 0
	if #packet.beside == 0 then
		return data
	end
	local beside = packet.beside
	packet.beside = {}
	return data, beside
end

-- Puts what is in `from` behind the messages of `packet`.
local function append(packet, from, isUnreliable: boolean)
	if not state.isRunning then
		return
	end
	if isUnreliable and packet.at > 0 and packet.at + from.at + 10 * (#packet.beside + #from.beside) > 980 then
		table.insert(packet.full, { taken(packet) })
	end
	local at = packet.at
	local size = at + from.at
	if size > buffer.len(packet.data) then
		local data = buffer.create(math.max(size, 2 * buffer.len(packet.data)))
		buffer.copy(data, 0, packet.data, 0, at)
		packet.data = data
	end
	buffer.copy(packet.data, at, from.data, 0, from.at)
	table.move(from.beside, 1, #from.beside, #packet.beside + 1, packet.beside)
	packet.at = size
	state.hasMore = true
end

-- Begins `state.one` with the number of the message, and says where to go on.
local function begin(message): number
	table.clear(state.one.beside)
	if state.isWide then
		buffer.writeu16(state.one.data, 0, message.number)
		return 2
	end
	buffer.writeu8(state.one.data, 0, message.number)
	return 1
end

-- Packs `value` into `state.one`, from `at` on. One that does not fit is an error for who called the caller of this.
local function pack(message, size: any, write: any, at: number, value: any)
	local one = state.one
	if write == nil then
		one.at = at
		return
	end
	local most = at + (if type(size) == "number" then size else size(value, 4))
	if most > buffer.len(one.data) then
		local data = buffer.create(math.max(most, 2 * buffer.len(one.data)))
		buffer.copy(data, 0, one.data, 0, at)
		one.data = data
	end
	one.at = write(one.data, at, value, 4, one.beside)
	if message.isUnreliable and one.at + 10 * #one.beside > 980 then
		error(`{message.name}: an unreliable message has room for 980 bytes, and this one takes {one.at + 10 * #one.beside}`, 3)
	end
end

-- Gives `state.one` to a player.
local function give(player: Player, isUnreliable: boolean)
	local peer = peerOf(player)
	if peer == nil then
		return
	end
	if isUnreliable then
		append(peer.unreliable, state.one, true)
		return
	end
	if not peer.isApart then
		-- From here to the end of the frame this player gets a call alone, with all messages in their order.
		peer.isApart = true
		state.hasApart = true
		append(peer.packet, state.all, false)
	end
	append(peer.packet, state.one, false)
end

-- Sends one call with unreliable messages: to the server, to one player, or to all.
local function fireUnreliable(player: Player?, data: buffer, beside: { Instance }?)
	if not state.isServer then
		state.unreliable:FireServer(data, beside)
	elseif player == nil then
		state.unreliable:FireAllClients(data, beside)
	else
		state.unreliable:FireClient(player, data, beside)
	end
end

local function flushUnreliable(packet, player: Player?)
	for _, call in packet.full do
		fireUnreliable(player, call[1], call[2])
	end
	table.clear(packet.full)
	if packet.at > 0 then
		fireUnreliable(player, taken(packet))
	end
end

-- Sends what the frame has gathered: one call for each player, and one for all when all get the same.
local function flushServer()
	local remote, all = state.remote, state.all
	local isForAll = all.at > 0
	local data, beside
	if isForAll then
		data, beside = taken(all)
	end
	if state.hasApart then
		state.hasApart = false
		for _, player in game:GetService("Players"):GetPlayers() do
			local peer = state.peers[player]
			if peer ~= nil and peer.isApart then
				peer.isApart = false
				remote:FireClient(player, taken(peer.packet))
			elseif isForAll then
				remote:FireClient(player, data, beside)
			end
		end
	elseif isForAll then
		remote:FireAllClients(data, beside)
	end
	flushUnreliable(state.allUnreliable)
	for player, peer in state.peers do
		flushUnreliable(peer.unreliable, player)
	end
end

local function flushClient()
	local server = state.server
	if server.packet.at > 0 then
		state.remote:FireServer(taken(server.packet))
	end
	flushUnreliable(server.unreliable)
end

local function flush()
	-- A client keeps its messages until it has found the remote.
	if state.hasMore and state.remote ~= nil then
		state.hasMore = false
		if state.isServer then
			flushServer()
		else
			flushClient()
		end
	end
end

---- Receiving

-- Whether `peer` may still send this message, which `perSecond` limits: that many at once, and as many again in each second.
local function isAllowed(peer, message): boolean
	local now = os.clock()
	local most = math.max(message.perSecond, 1)
	local left = peer.left[message]
	left = if left == nil then most else math.min(most, left + (now - peer.counted[message]) * message.perSecond)
	peer.counted[message] = now
	if left < 1 then
		peer.left[message] = left
		return false
	end
	peer.left[message] = left - 1
	return true
end

-- Keeps a message until somebody listens, but not without end.
local function wait(message, peer, value: any, id: number?)
	if message.isUnreliable then
		return
	end
	if peer.waiting >= 1000 then
		if not message.hasWarned then
			message.hasWarned = true
			warn(`bloodmoon/networking: {message.name}: 1000 messages wait and nobody listens, so more are dropped`)
		end
		return
	end
	peer.waiting += 1
	if message.waiting == nil then
		message.waiting = {}
	end
	table.insert(message.waiting, { peer = peer, value = value, id = id, came = os.clock() })
end

-- Gives out the messages that waited, now that somebody listens.
local function giveWaiting(message)
	local waiting = message.waiting
	message.waiting = nil
	for _, one in waiting or {} do
		one.peer.waiting -= 1
		-- Nobody needs the answer to a question whose time is over.
		if one.id == nil or os.clock() - one.came < message.timeout then
			message.deliver(message, one.peer, one.value, one.id)
		end
	end
end

local function readValue(message, data: buffer, at: number, beside: any): (number?, any)
	if message.read == nil then
		return at
	end
	return message.read(data, at, 1, beside)
end

local function deliver(message, peer, value: any)
	-- `waiting` is still there when somebody has just begun to listen: those come first.
	if message.waiting ~= nil or #message.listeners == 0 then
		wait(message, peer, value)
		return
	end
	-- Each in a thread of its own, so that one which fails or yields does not stop the others.
	for _, listener in message.listeners do
		if peer.player ~= nil then
			task.spawn(listener, peer.player, value)
		else
			task.spawn(listener, value)
		end
	end
end

-- Reads a whole call into `got`, four entries for each message, and says how many entries, or gives `nil` and what is wrong.
-- Stops at a message whose file was not loaded yet, and gives its number.
local function readAll(data: buffer, beside: any, got: any): (number?, any)
	local at, size, count = 0, buffer.len(data), 0
	local first = if state.isWide then 2 else 1
	beside.at = 0
	while at < size do
		got.name = nil
		if at + first > size then
			return nil, "too short"
		end
		local number = if state.isWide then buffer.readu16(data, at) else buffer.readu8(data, at)
		local message = state.messages[number]
		if message == nil and state.names[number] ~= nil and not state.isMissing[number] then
			return 0, number
		end
		if message == nil or message.next == nil then
			return nil, "unknown message"
		end
		got.name = message.name
		beside.wrong = false
		local to, value, id, status = message.next(message, data, at + first, beside)
		if to == nil then
			return nil, value
		end
		got[count + 1], got[count + 2], got[count + 3], got[count + 4] = message, value, id, if beside.wrong then 3 else status
		count += 4
		at = to
	end
	return count
end

-- Keeps a call for when the file of its messages is loaded.
local function hold(peer, data: buffer, beside: any, since: number, number: number)
	if peer.held == nil then
		peer.held = {}
		peer.heldFor = number
		state.holding[peer.player or "server"] = peer
	end
	-- A call costs memory also when it is empty, and so does each instance.
	peer.heldSize += 100 + buffer.len(data) + 20 * #beside
	if peer.player ~= nil and peer.heldSize > 100000 then
		refuse(peer, "too much before the server was ready")
		return
	end
	table.insert(peer.held, { data = data, beside = beside, since = since })
end

-- One call of a remote. All of it is read before a message is given out, so that a bad one drops the others too.
local function receive(peer, data: any, beside: any, isUnreliable: boolean, since: number)
	if typeof(data) ~= "buffer" then
		refuse(peer, "not a buffer")
		return
	end
	if beside == nil then
		beside = {}
	elseif type(beside) ~= "table" then
		refuse(peer, "not a list of instances")
		return
	end
	if peer.held ~= nil and not isUnreliable then
		hold(peer, data, beside, since, peer.heldFor)
		return
	end
	local got = {}
	local count, later = readAll(data, beside, got)
	if count == nil then
		refuse(peer, later, got.name)
		return
	end
	if later ~= nil then
		if not isUnreliable then
			hold(peer, data, beside, since, later)
		end
		return
	end
	local hasTold = false
	for i = 1, count, 4 do
		local message, value, id, status = got[i], got[i + 1], got[i + 2], got[i + 3]
		if state.isServer and status == nil and message.perSecond ~= nil and not isAllowed(peer, message) then
			status = 2
		end
		-- Once for each call, or one full of such messages would cost the server more than the player.
		if status ~= nil and not hasTold and (state.isServer or id == nil) then
			hasTold = true
			refuse(peer, if status == 2 then "too many" else "an instance is missing or of another class", message.name)
		end
		if status == nil then
			message.deliver(message, peer, value, id)
		elseif id ~= nil then
			message.close(message, peer, value, id, status)
		end
	end
end

local function retry(peer)
	local held = peer.held or {}
	peer.held = nil
	peer.heldSize = 0
	state.holding[peer.player or "server"] = nil
	-- When one has to wait again, `receive` keeps those behind it as well.
	for _, call in held do
		receive(peer, call.data, call.beside, false, call.since)
	end
end

local function retryAll()
	for _, peer in table.clone(state.holding) do
		retry(peer)
	end
end

local function step()
	for _, peer in table.clone(state.holding) do
		if os.clock() - peer.held[1].since > 10 then
			state.isMissing[peer.heldFor] = true
			warn(`bloodmoon/networking: {state.names[peer.heldFor]} came, but no script here has loaded the file that makes it`)
			retry(peer)
		end
	end
	-- After all that the game does in this step of the frame.
	task.defer(flush)
end

---- The beginning

local function connect(remote, unreliable)
	state.remote = remote
	state.unreliable = unreliable
	for _, event in { remote, unreliable } do
		local isUnreliable = event == unreliable
		if state.isServer then
			event.OnServerEvent:Connect(function(player, data, beside)
				local peer = peerOf(player)
				if peer ~= nil then
					receive(peer, data, beside, isUnreliable, os.clock())
				end
			end)
		else
			event.OnClientEvent:Connect(function(data, beside)
				receive(state.server, data, beside, isUnreliable, os.clock())
			end)
		end
	end
end

-- Finds the remote of the server. Its name has the code of all messages, so one with other messages is never read.
local function find(name: string)
	local storage = game:GetService("ReplicatedStorage")
	local remote = storage:WaitForChild(name, 5)
	if remote == nil then
		local other = false
		for _, child in storage:GetChildren() do
			other = other or string.find(child.Name, "bloodmoon_networking_", 1, true) == 1
		end
		if other then
			warn("bloodmoon/networking: this client and the server have different messages, so none are sent. Sync all of the project and start again")
		else
			warn("bloodmoon/networking: the server has not made any message yet. A script there has to import the file with the messages")
		end
		remote = storage:WaitForChild(name)
	end
	connect(remote, remote:WaitForChild("Unreliable"))
end

-- Makes what all messages share.
local function start()
	local RunService = game:GetService("RunService")
	local code, names = messages()
	local name = `bloodmoon_networking_{code}`
	-- A story or a plugin can load the file while the game does not run. Then nothing is sent, and no remote is left in the place.
	local isRunning = RunService:IsRunning()
	if isRunning and RunService:IsServer() and game:GetService("ReplicatedStorage"):FindFirstChild(name) then
		error("bloodmoon/networking: this game has loaded the library twice on the server. A script in an Actor cannot use messages", 0)
	end
	state.names = names
	state.numbers = {}
	for number, name in names do
		state.numbers[name] = number
	end
	state.isWide = #names > 255
	state.isMissing = {}
	state.messages = {}
	state.holding = {}
	state.one = newPacket()
	state.hasMore = false
	state.isRunning = isRunning
	state.isServer = isRunning and RunService:IsServer()
	if state.isServer then
		state.peers = {}
		state.refused = {}
		state.all = newPacket()
		state.allUnreliable = newPacket()
		state.hasApart = false
		local Players = game:GetService("Players")
		Players.PlayerRemoving:Connect(function(player)
			forget(player)
			-- And what still came from the player while leaving.
			task.delay(1, forget, player)
		end)
		local remote = Instance.new("RemoteEvent")
		remote.Name = name
		local unreliable = Instance.new("UnreliableRemoteEvent")
		unreliable.Name = "Unreliable"
		unreliable.Parent = remote
		connect(remote, unreliable)
		remote.Parent = game:GetService("ReplicatedStorage")
	else
		state.asks = {}
		state.lastAsk = 0
		state.server = newPeer()
		if not isRunning then
			return
		end
		task.spawn(find, name)
	end
	RunService.Heartbeat:Connect(step)
end

local function isServer(): boolean
	if state.names == nil then
		start()
	end
	return state.isServer
end

-- The message `name`. Where it comes, `takes` reads it, `gives` hands it to the game, and `closes` ends a request without a value.
local function define(name: string, size: any, write: any, read: any, options: any, isToServer: boolean, takes: any, gives: any, closes: any): any
	local comesHere = isServer() == isToServer
	local number = state.numbers[name]
	if number == nil then
		error(`bloodmoon/networking: {name} is not in include/bloodmoon/networking. Build the project again, and sync that folder too`, 3)
	end
	if state.messages[number] ~= nil then
		-- A file can be loaded twice, as those in `StarterGui` are.
		return state.messages[number]
	end
	local message = {
		name = name,
		number = number,
		size = size,
		write = write,
		read = read,
		perSecond = options and options.perSecond,
		isUnreliable = options ~= nil and options.unreliable == true,
		isToServer = isToServer,
		listeners = {},
		next = if comesHere then takes else nil,
		deliver = gives,
		close = closes,
	}
	state.messages[number] = message
	if next(state.holding) ~= nil then
		task.defer(retryAll)
	end
	return message
end

---- What the compiler calls

local function toServer(name: string, size: any, write: any, read: any, options: any): any
	return define(name, size, write, read, options, true, readValue, deliver)
end

local function toClient(name: string, size: any, write: any, read: any, options: any): any
	return define(name, size, write, read, options, false, readValue, deliver)
end

-- `shoot.send(value)` of a client.
local function send(message, value: any)
	if state.isServer then
		error(`{message.name}: only a client can send this`, 2)
	end
	pack(message, message.size, message.write, begin(message), value)
	append(if message.isUnreliable then state.server.unreliable else state.server.packet, state.one, message.isUnreliable)
end

-- `enemies.send(player, value)`, or with a list of players.
local function sendTo(message, to: any, value: any)
	if not state.isServer then
		error(`{message.name}: only the server can send this`, 2)
	end
	pack(message, message.size, message.write, begin(message), value)
	if typeof(to) == "Instance" then
		give(to, message.isUnreliable)
		return
	end
	for _, player in to do
		give(player, message.isUnreliable)
	end
end

local function sendAll(message, value: any)
	if not state.isServer then
		error(`{message.name}: only the server can send this`, 2)
	end
	pack(message, message.size, message.write, begin(message), value)
	if message.isUnreliable then
		append(state.allUnreliable, state.one, true)
		return
	end
	append(state.all, state.one, false)
	if state.hasApart then
		for _, peer in state.peers do
			if peer.isApart then
				append(peer.packet, state.one, false)
			end
		end
	end
end

local function sendExcept(message, except: Player, value: any)
	if not state.isServer then
		error(`{message.name}: only the server can send this`, 2)
	end
	pack(message, message.size, message.write, begin(message), value)
	for _, player in game:GetService("Players"):GetPlayers() do
		if player ~= except then
			give(player, message.isUnreliable)
		end
	end
end

local function on(message, listener: any): () -> ()
	if state.isServer ~= message.isToServer then
		error(`{message.name}: only {if message.isToServer then "the server" else "a client"} can listen to this`, 2)
	end
	-- Another list each time: one that is being gone through stays as it is.
	message.listeners = table.clone(message.listeners)
	table.insert(message.listeners, listener)
	if message.waiting ~= nil then
		task.defer(giveWaiting, message)
	end
	return function()
		local at = table.find(message.listeners, listener)
		if at then
			message.listeners = table.clone(message.listeners)
			table.remove(message.listeners, at)
		end
	end
end

local function onRefused(listener: any): () -> ()
	if not isServer() then
		error("onRefused: only the server refuses messages", 2)
	end
	state.refused = table.clone(state.refused)
	table.insert(state.refused, listener)
	return function()
		local at = table.find(state.refused, listener)
		if at then
			state.refused = table.clone(state.refused)
			table.remove(state.refused, at)
		end
	end
end

---- Requests

-- Answers a question: with a value, or with the number of a reason.
local function reply(message, peer, id: number, status: number, value: any)
	local at = begin(message)
	buffer.writeu16(state.one.data, at, id)
	buffer.writeu8(state.one.data, at + 2, status)
	state.one.at = at + 3
	if status == 0 then
		local ok, why = pcall(pack, message, message.answerSize, message.writeAnswer, at + 3, value)
		if not ok then
			warn(`bloodmoon/networking: the reply to {message.name}: {why}`)
			reply(message, peer, id, 1)
			return
		end
	end
	give(peer.player, false)
end

local function refuseAsk(message, peer, _: any, id: number, status: number)
	reply(message, peer, id, status)
end

local function trace(why: any): string
	return debug.traceback(tostring(why), 2)
end

local function work(message, peer, value: any, id: number)
	local ok, result = xpcall(message.answers, trace, peer.player, value)
	-- An async function gives a promise.
	if ok and message.Promise.is(result) then
		ok, result = result:await()
	end
	if not ok then
		warn(`bloodmoon/networking: {message.name}: {tostring(result)}`)
		reply(message, peer, id, 1)
		return
	end
	reply(message, peer, id, 0, result)
end

local function readAsk(message, data: buffer, at: number, beside: any): (number?, any, number?)
	if at + 2 > buffer.len(data) then
		return nil, "too short"
	end
	local to, value = readValue(message, data, at + 2, beside)
	return to, value, buffer.readu16(data, at)
end

local function deliverAsk(message, peer, value: any, id: number)
	if message.waiting ~= nil or message.answers == nil then
		wait(message, peer, value, id)
	else
		task.spawn(work, message, peer, value, id)
	end
end

local function readAnswer(message, data: buffer, at: number, beside: any): (number?, any, number?, number?)
	if at + 3 > buffer.len(data) then
		return nil, "too short"
	end
	local id, status = buffer.readu16(data, at), buffer.readu8(data, at + 2)
	if status ~= 0 then
		return at + 3, nil, id, status
	elseif message.readTheAnswer == nil then
		return at + 3, nil, id
	end
	local to, value = message.readTheAnswer(data, at + 3, 1, beside)
	return to, value, id
end

-- Ends a question: with its answer or with the reason why there is none.
local function close(message, _: any, value: any, id: number, status: number?)
	local ask = state.asks[id]
	-- Its time may be over, and the number given to another one.
	if ask == nil or ask.message ~= message then
		return
	end
	state.asks[id] = nil
	if status ~= 0 then
		task.cancel(ask.thread)
	end
	if status == nil then
		ask.resolve(value)
	elseif status == 0 then
		ask.reject("no answer in time")
	elseif status == 1 then
		ask.reject("error on the server")
	elseif status == 2 then
		ask.reject("too many requests")
	else
		ask.reject("an instance is missing or of another class")
	end
end

-- `Promise` is that of the runtime library.
local function request(name: string, Promise: any, size: any, write: any, read: any, answerSize: any, writeAnswer: any, readTheAnswer: any, options: any): any
	local message = if isServer()
		then define(name, size, write, read, options, true, readAsk, deliverAsk, refuseAsk)
		else define(name, size, write, read, options, false, readAnswer, close, close)
	message.answerSize = answerSize
	message.writeAnswer = writeAnswer
	message.readTheAnswer = readTheAnswer
	message.Promise = Promise
	message.timeout = options and options.timeout or 10
	return message
end

local function ask(message, value: any): any
	if state.isServer then
		error(`{message.name}: only a client can ask this`, 2)
	end
	local id = state.lastAsk
	repeat
		id = (id + 1) % 65536
	until state.asks[id] == nil or id == state.lastAsk
	if state.asks[id] ~= nil then
		error(`{message.name}: 65536 requests are still open`, 2)
	end
	local at = begin(message)
	buffer.writeu16(state.one.data, at, id)
	pack(message, message.size, message.write, at + 2, value)
	state.lastAsk = id
	append(state.server.packet, state.one, false)
	return message.Promise.new(function(resolve, reject, onCancel)
		local thread = task.delay(message.timeout, close, message, nil, nil, id, 0)
		state.asks[id] = { message = message, resolve = resolve, reject = reject, thread = thread }
		onCancel(function()
			state.asks[id] = nil
			task.cancel(thread)
		end)
	end)
end

local function answer(message, answers: any)
	if not state.isServer then
		error(`{message.name}: only the server can answer this`, 2)
	end
	if message.answers ~= nil then
		error(`{message.name}: there is an answer to this already`, 2)
	end
	message.answers = answers
	if message.waiting ~= nil then
		task.defer(giveWaiting, message)
	end
end
