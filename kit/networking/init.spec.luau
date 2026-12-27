local newWorld = require("./world.help")

---- How a few types are packed, by hand: what the compiler gives a message.

-- What a value takes, how to write it, and how to read it.
type Packed = { any }

local function whole(value: number, most: number, field: string, kind: string, level: number)
	if value % 1 ~= 0 or value < 0 or value > most then
		error(`{field}: {value} does not fit in {kind}`, level + 1)
	end
end

local U8: Packed = {
	1,
	function(out, at, value, level)
		whole(value, 255, "value", "u8", level)
		buffer.writeu8(out, at, value)
		return at + 1
	end,
	function(data, at)
		if at + 1 > buffer.len(data) then
			return nil, "too short"
		end
		return at + 1, buffer.readu8(data, at)
	end,
}

-- { target: u16; aim: Vector3 }
local Aim: Packed = {
	14,
	function(out, at, value, level)
		whole(value.target, 65535, "target", "u16", level)
		buffer.writeu16(out, at, value.target)
		buffer.writef32(out, at + 2, value.x)
		buffer.writef32(out, at + 6, value.y)
		buffer.writef32(out, at + 10, value.z)
		return at + 14
	end,
	function(data, at)
		if at + 14 > buffer.len(data) then
			return nil, "too short"
		end
		local x, y, z = buffer.readf32(data, at + 2), buffer.readf32(data, at + 6), buffer.readf32(data, at + 10)
		if x - x ~= 0 or y - y ~= 0 or z - z ~= 0 then
			return nil, "aim: not finite"
		end
		return at + 14, { target = buffer.readu16(data, at), x = x, y = y, z = z }
	end,
}

-- Array<u8>, at most 1000
local List: Packed = {
	function(value) return 2 + #value end,
	function(out, at, value, level)
		if #value > 1000 then
			error("too long", level)
		end
		buffer.writeu16(out, at, #value)
		for i, one in value do
			whole(one, 255, `[{i - 1}]`, "u8", level)
			buffer.writeu8(out, at + 1 + i, one)
		end
		return at + 2 + #value
	end,
	function(data, at)
		if at + 2 > buffer.len(data) then
			return nil, "too short"
		end
		local count = buffer.readu16(data, at)
		if count > 1000 then
			return nil, "too long"
		elseif at + 2 + count > buffer.len(data) then
			return nil, "too short"
		end
		local out = table.create(count)
		for i = 1, count do
			out[i] = buffer.readu8(data, at + 1 + i)
		end
		return at + 2 + count, out
	end,
}

-- { part: BasePart; n: u8 }
local function partOf(typeOf: any): Packed
	return {
		1,
		function(out, at, value, level, beside)
			whole(value.n, 255, "n", "u8", level)
			table.insert(beside, value.part)
			buffer.writeu8(out, at, value.n)
			return at + 1
		end,
		function(data, at, _, beside)
			if at + 1 > buffer.len(data) then
				return nil, "too short"
			end
			beside.at += 1
			local part = beside[beside.at]
			if typeOf(part) ~= "Instance" or not part:IsA("BasePart") then
				beside.wrong = true
			end
			return at + 1, { part = part, n = buffer.readu8(data, at) }
		end,
	}
end

---- The tests

local NAMES = { "net.buy", "net.empty", "net.enemies", "net.hit", "net.list", "net.look", "net.part", "net.shoot", "net.show", "net.stop" }

return function(_: any, kit: string)
	local function world(players: number?, options: any): any
		options = options or {}
		return newWorld(`{kit}/networking/init.luau`, `{kit}/../oracle/node_modules/roblox-ts/include/Promise.luau`, "c0de", options.names or NAMES, players, options)
	end

	-- The shared file of the game, loaded on one side.
	local function load(game: any, side: any, options: any): any
		local net, o = side.net, options or {}
		local Part = partOf(game.typeof)
		local function pack(kind: Packed): (any, any, any)
			return kind[1], kind[2], kind[3]
		end
		local out: any = {}
		local size, write, read = pack(U8)
		out.hit = net.toServer("net.hit", size, write, read)
		out.show = net.toClient("net.show", size, write, read)
		size, write, read = pack(Aim)
		out.shoot = net.toServer("net.shoot", size, write, read, o.shoot)
		out.empty = net.toServer("net.empty")
		size, write, read = pack(List)
		out.list = net.toServer("net.list", size, write, read)
		out.enemies = net.toClient("net.enemies", size, write, read, o.enemies)
		out.look = net.toServer("net.look", size, write, read, { unreliable = true })
		size, write, read = pack(Part)
		out.part = net.toClient("net.part", size, write, read)
		if o.buy ~= false then
			local size, write, read = pack(Aim)
			out.buy = net.request("net.buy", side.Promise, size, write, read, U8[1], U8[2], U8[3], o.buy)
			out.stop = net.request("net.stop", side.Promise)
		end
		return out
	end

	-- A game where everybody has loaded the file and found the remote.
	local function started(players: number?, options: any): (any, any, { any })
		local game = world(players)
		local server, clients = load(game, game.server, options), {}
		for i, client in game.clients do
			clients[i] = load(game, client, options)
		end
		game.step(2)
		return game, server, clients
	end

	local function same(got: any, want: any, what: string)
		local function text(value: any): string
			if type(value) ~= "table" or getmetatable(value) ~= nil then
				return tostring(value)
			end
			local keys, parts = {}, {}
			for key in value do
				table.insert(keys, key)
			end
			table.sort(keys, function(a, b) return tostring(a) < tostring(b) end)
			for _, key in keys do
				table.insert(parts, `{key}={text(value[key])}`)
			end
			return `\{{table.concat(parts, " ")}\}`
		end
		if text(got) ~= text(want) then
			error(`{what}: {text(got)} and not {text(want)}`, 2)
		end
	end
	local function quiet(game: any)
		same(game.errors, {}, "errors")
		same(game.warnings, {}, "warnings")
	end
	local function fails(f: () -> any, wanted: string)
		local ok, why = pcall(f)
		if ok or not string.find(tostring(why), wanted, 1, true) then
			error(`{wanted}: {why}`, 2)
		end
		-- The place is that of the line in this file which made the call.
		if not string.find(tostring(why), "spec", 1, true) then
			error(`not at the caller: {why}`, 2)
		end
	end

	local tests: { [string]: () -> () } = {}

	tests["all messages of a frame go in one call, in their order"] = function()
		local game, server, clients = started()
		local seen = {}
		local function see(name: string)
			return function(player, value)
				assert(player == game.clients[1].player)
				table.insert(seen, `{name} {if type(value) == "table" then value.target or #value else value}`)
			end
		end
		game.server.net.on(server.hit, see("hit"))
		game.server.net.on(server.shoot, see("shoot"))
		game.server.net.on(server.empty, see("empty"))
		game.server.net.on(server.list, see("list"))
		local net = game.clients[1].net
		for i = 1, 10 do
			net.send(clients[1].shoot, { target = i, x = 1, y = 2.5, z = -3 })
		end
		same(#game.calls, 0, "calls before the end of the frame")
		game.step()
		same(#game.calls, 1, "calls")
		same(game.calls[1].bytes, 150, "bytes of ten shoot")
		game.step()
		same(#seen, 10, "messages")
		table.clear(seen)
		net.send(clients[1].hit, 7)
		net.send(clients[1].empty)
		net.send(clients[1].list, { 1, 2, 3 })
		net.send(clients[1].hit, 8)
		game.step(2)
		same(table.concat(seen, ", "), "hit 7, empty nil, list 3, hit 8", "order")
		same(game.calls[2].bytes, 2 + 1 + 6 + 2, "bytes")
		game.step(5)
		same(#game.calls, 2, "a frame without messages has no call")
		quiet(game)
	end

	tests["a value that does not fit is an error where it is sent, and nothing of it goes out"] = function()
		local game, server, clients = started()
		local net, seen = game.clients[1].net, {}
		game.server.net.on(server.list, function(_, list) table.insert(seen, #list) end)
		net.send(clients[1].list, { 1 })
		fails(function() net.send(clients[1].list, { 1, 2, 256 }) end, "[2]: 256 does not fit in u8")
		fails(function() net.send(clients[1].shoot, { target = 70000, x = 0, y = 0, z = 0 }) end, "target: 70000 does not fit in u16")
		fails(function() net.ask(clients[1].buy, { target = -1, x = 0, y = 0, z = 0 }) end, "target: -1 does not fit in u16")
		net.send(clients[1].list, { 1, 2 })
		fails(function() game.server.net.sendAll(server.show, 0.5) end, "value: 0.5 does not fit in u8")
		fails(function() game.server.net.sendTo(server.show, game.clients[1].player, 256) end, "256 does not fit in u8")
		fails(function() game.server.net.sendExcept(server.show, game.clients[1].player, 256) end, "256 does not fit in u8")
		game.step(2)
		same(seen, { 1, 2 }, "lists")
		same(#game.calls, 1, "calls")
		quiet(game)
	end

	tests["the server sends to one, to a list, to all, and to all but one"] = function()
		local game, server, clients = started(3)
		local seen = { {}, {}, {} }
		for i, client in game.clients do
			client.net.on(clients[i].show, function(value) table.insert(seen[i], value) end)
		end
		local net, players = game.server.net, {}
		for i, client in game.clients do
			players[i] = client.player
		end
		net.sendAll(server.show, 1)
		net.sendAll(server.show, 2)
		game.step(2)
		same(#game.calls, 1, "one call for all")
		same(game.calls[1].to, "all", "to all")
		net.sendAll(server.show, 3)
		net.sendTo(server.show, players[2], 4)
		net.sendAll(server.show, 5)
		net.sendTo(server.show, { players[1], players[2] }, 6)
		net.sendExcept(server.show, players[1], 7)
		net.sendAll(server.show, 8)
		game.step(2)
		same(seen, { { 1, 2, 3, 5, 6, 8 }, { 1, 2, 3, 4, 5, 6, 7, 8 }, { 1, 2, 3, 5, 7, 8 } }, "what each got")
		same(#game.calls, 4, "one call for each player")
		net.sendTo(server.show, players[2], 9)
		net.sendTo(server.show, {}, 10)
		game.step(2)
		same(#game.calls, 5, "only who gets something")
		net.sendAll(server.show, 11)
		game.step(2)
		same(#game.calls, 6, "one call for all again")
		same(seen[3], { 1, 2, 3, 5, 7, 8, 11 }, "the third")
		quiet(game)
	end

	tests["a listener that fails or yields does not stop the others, and one can stop"] = function()
		local game, server, clients = started()
		local net, seen = game.server.net, {}
		net.on(server.hit, function(_, value) error(`broken {value}`) end)
		net.on(server.hit, function(_, value)
			game.task.wait(1)
			table.insert(seen, `late {value}`)
		end)
		local stop
		stop = net.on(server.hit, function(_, value)
			table.insert(seen, `once {value}`)
			stop()
			stop()
		end)
		net.on(server.hit, function(_, value) table.insert(seen, `last {value}`) end)
		net.on(server.empty, function()
			net.on(server.empty, function() table.insert(seen, "one that was not there yet") end)
		end)
		game.clients[1].net.send(clients[1].empty)
		game.clients[1].net.send(clients[1].hit, 1)
		game.clients[1].net.send(clients[1].hit, 2)
		game.step(2)
		same(seen, { "once 1", "last 1", "last 2" }, "at once")
		same(#game.errors, 2, "errors")
		assert(string.find(game.errors[1], "broken 1", 1, true))
		game.step(1, 1)
		game.step()
		same(seen, { "once 1", "last 1", "last 2", "late 1", "late 2" }, "later")
	end

	tests["messages wait until somebody listens, and those after them stay behind"] = function()
		local game, server, clients = started()
		local net, seen = game.clients[1].net, {}
		net.send(clients[1].hit, 1)
		net.send(clients[1].hit, 2)
		net.send(clients[1].look, { 9 })
		game.step(3)
		local before = true
		game.server.net.on(server.hit, function(_, value)
			assert(not before, "a listener runs before the line after `on`")
			table.insert(seen, value)
		end)
		before = false
		game.server.net.on(server.look, function() error("an unreliable message waited") end)
		net.send(clients[1].hit, 3)
		game.step(2)
		same(seen, { 1, 2, 3 }, "order")
		quiet(game)
		-- Also when one comes in the same call that made somebody listen.
		net.send(clients[1].shoot, { target = 1, x = 0, y = 0, z = 0 })
		game.step(2)
		table.clear(seen)
		game.server.net.on(server.list, function()
			game.server.net.on(server.shoot, function(_, value) table.insert(seen, value.target) end)
		end)
		net.send(clients[1].list, {})
		net.send(clients[1].shoot, { target = 2, x = 0, y = 0, z = 0 })
		game.step(2)
		same(seen, { 1, 2 }, "order in one call")
		-- Not without end.
		for _ = 1, 1100 do
			net.send(clients[1].empty)
		end
		game.step(2)
		same(#game.warnings, 1, "warnings")
		local count = 0
		game.server.net.on(server.empty, function() count += 1 end)
		game.step()
		same(count, 1000, "how many waited")
		net.send(clients[1].empty)
		game.step(2)
		same(count, 1001, "and then all come")
	end

	tests["a file that is loaded late misses nothing, and the order stays"] = function()
		local game = world(1)
		local server = load(game, game.server)
		local net, client = game.clients[1].net, game.clients[1]
		local seen = {}
		-- This client has another file first: `net.enemies` is not known to it.
		local show = net.toClient("net.show", U8[1], U8[2], U8[3])
		net.on(show, function(value) table.insert(seen, value) end)
		game.step(2)
		game.server.net.sendAll(server.show, 1)
		game.step(2)
		game.server.net.sendAll(server.show, 2)
		game.server.net.sendAll(server.enemies, { 1, 2 })
		game.step()
		game.server.net.sendAll(server.show, 3)
		game.step(2)
		same(seen, { 1 }, "before the file is there")
		local enemies = load(game, client).enemies
		net.on(enemies, function(list) table.insert(seen, `list {#list}`) end)
		game.step(2)
		same(seen, { 1, 2, "list 2", 3 }, "after")
		quiet(game)
	end

	tests["a file that is never loaded does not hold up the rest for good"] = function()
		local game = world(1)
		local server = load(game, game.server)
		local net, seen = game.clients[1].net, {}
		local show = net.toClient("net.show", U8[1], U8[2], U8[3])
		net.on(show, function(value) table.insert(seen, value) end)
		game.step(2)
		game.server.net.sendAll(server.enemies, { 1, 2 })
		game.step()
		game.server.net.sendAll(server.show, 1)
		game.step(2)
		game.step(11, 1)
		game.server.net.sendAll(server.show, 2)
		game.step(2)
		same(seen, { 1, 2 }, "messages")
		assert(string.find(game.warnings[1], "net.enemies came, but no script here has loaded the file", 1, true))
	end

	tests["the client keeps its messages until it has found the remote"] = function()
		local game = world(1)
		local client = load(game, game.clients[1])
		game.clients[1].net.send(client.hit, 1)
		game.step(60)
		same(#game.calls, 0, "calls")
		local server, seen = load(game, game.server), {}
		game.server.net.on(server.hit, function(_, value) table.insert(seen, value) end)
		game.step(4)
		same(seen, { 1 }, "messages")
		quiet(game)
	end

	tests["another version of the messages is said, and never read"] = function()
		local game = world(1, { clientCode = "0ther" })
		local server, client = load(game, game.server), load(game, game.clients[1])
		game.server.net.on(server.hit, function() error("read") end)
		game.clients[1].net.send(client.hit, 1)
		game.step(6, 1)
		same(#game.calls, 0, "calls")
		same(#game.warnings, 1, "warnings")
		assert(string.find(game.warnings[1], "this client and the server have different messages", 1, true))
		game = world(1)
		load(game, game.clients[1])
		game.step(6, 1)
		assert(string.find(game.warnings[1], "the server has not made any message yet", 1, true))
	end

	tests["perSecond counts each player alone, and drops only what is too many"] = function()
		local game, server, clients = started(2, { shoot = { perSecond = 20 } })
		local seen, refused, hits = { 0, 0 }, {}, 0
		local function index(player) return if player == game.clients[1].player then 1 else 2 end
		game.server.net.on(server.shoot, function(player) seen[index(player)] += 1 end)
		game.server.net.on(server.hit, function() hits += 1 end)
		game.server.net.onRefused(function(player, reason, name) table.insert(refused, `{index(player)} {name} {reason}`) end)
		local function shoot(i, count)
			for _ = 1, count do
				game.clients[i].net.send(clients[i].shoot, { target = 1, x = 0, y = 0, z = 0 })
			end
		end
		shoot(1, 23)
		game.clients[1].net.send(clients[1].hit, 1)
		shoot(2, 20)
		game.step(2)
		same(seen, { 20, 20 }, "shots")
		same(hits, 1, "the rest of the call")
		same(refused, { "1 net.shoot too many" }, "refused")
		game.step(1, 0.5)
		shoot(1, 11)
		game.step(2)
		-- Ten for the half second, and what the frames since then give.
		same(seen[1], 30, "half a second later")
		-- Twenty a second, for long, are never too many, also when half a second of them comes at once.
		game.step(1, 2)
		table.clear(refused)
		for _ = 1, 100 do
			shoot(2, 10)
			game.step(1, 0.5)
		end
		game.step(1, 1)
		same(seen[2], 1020, "at the limit")
		same(refused, {}, "refused at the limit")
		quiet(game)
	end

	tests["unreliable messages stay under the size that Roblox drops"] = function()
		local game, server, clients = started(2, { enemies = { unreliable = true } })
		local net, seen = game.server.net, {}
		game.clients[1].net.on(clients[1].enemies, function(list) table.insert(seen, #list) end)
		local list = table.create(400, 1)
		for _ = 1, 5 do
			net.sendAll(server.enemies, list)
		end
		net.sendTo(server.enemies, game.clients[1].player, { 1 })
		net.sendAll(server.show, 1)
		game.step(2)
		for _, call in game.calls do
			assert(call.isUnreliable == (call.bytes > 3), "which remote")
			assert(call.bytes <= 980, "too large")
			if call.bytes == 4 then
				call.isUnreliable = true
			end
		end
		same(#seen, 6, "messages")
		same(#game.calls, 1 + 3 + 1, "calls")
		fails(function() net.sendAll(server.enemies, table.create(1000, 1)) end, "net.enemies: an unreliable message has room for 980 bytes, and this one takes 1003")
		net.sendAll(server.enemies, table.create(977, 1))
		game.isLossy = true
		game.step(2)
		same(#seen, 6, "one that is lost")
		quiet(game)
	end

	tests["instances go beside the buffer, and one that is wrong drops only its message"] = function()
		local game, server, clients = started(2)
		local net, seen, all = game.server.net, {}, game.part("Part")
		game.clients[1].net.on(clients[1].part, function(value)
			assert(value.part.ClassName == "Part")
			table.insert(seen, value.n)
		end)
		net.sendAll(server.part, { part = all, n = 1 })
		net.sendTo(server.part, game.clients[1].player, { part = all, n = 2 })
		net.sendAll(server.part, { part = game.part("Part", game.server), n = 3 })
		net.sendAll(server.part, { part = game.part("Folder"), n = 4 })
		net.sendAll(server.part, { part = all, n = 5 })
		fails(function() net.sendAll(server.part, { part = all, n = 500 }) end, "n: 500")
		net.sendAll(server.part, { part = all, n = 6 })
		game.step(2)
		same(seen, { 1, 2, 5, 6 }, "parts")
		same(#game.warnings, 2, "one warning for each client, as it was one call")
		assert(string.find(game.warnings[1], "net.part: an instance is missing", 1, true))
	end

	tests["a request gets its answer, also from a function that yields or gives a promise"] = function()
		local game, server, clients = started(2)
		local net = game.server.net
		local how = "plain"
		-- One question comes before there is an answer.
		local got = {}
		local function ask(i, target)
			game.clients[i].net.ask(clients[i].buy, { target = target, x = 0, y = 0, z = 0 })
				:andThen(function(value) table.insert(got, `{i}: {value}`) end, function(why) table.insert(got, `{i}: {why}`) end)
		end
		ask(1, 1)
		game.step(2)
		net.answer(server.buy, function(player, value)
			assert(player == game.clients[1].player or player == game.clients[2].player)
			if how == "yields" then
				game.task.wait(1)
			elseif how == "promise" then
				return game.server.Promise.new(function(resolve) resolve(value.target + 1) end)
			elseif how == "fails" then
				error("a secret")
			elseif how == "rejects" then
				return game.server.Promise.reject("a secret")
			elseif how == "large" then
				return 256
			end
			return value.target + 1
		end)
		fails(function() net.answer(server.buy, function() end) end, "net.buy: there is an answer to this already")
		game.step(3)
		same(got, { "1: 2" }, "before the answer was there")
		table.clear(got)
		how = "yields"
		ask(1, 10)
		game.step(2)
		how = "plain"
		ask(2, 20)
		ask(1, 30)
		game.step(4)
		how = "promise"
		ask(2, 40)
		game.step(4)
		game.step(1, 1)
		game.step(2)
		same(got, { "1: 31", "2: 21", "2: 41", "1: 11" }, "answers")
		quiet(game)
		table.clear(got)
		for _, one in { "fails", "rejects", "large" } do
			how = one
			ask(1, 1)
			game.step(4)
		end
		same(got, { "1: error on the server", "1: error on the server", "1: error on the server" }, "errors")
		same(#game.warnings, 3, "the server says why")
		assert(string.find(game.warnings[1], "net.buy: ", 1, true) and string.find(game.warnings[1], "a secret", 1, true))
		assert(string.find(game.warnings[3], "256 does not fit in u8", 1, true))
	end

	tests["a request has a time limit, a limit for each second, and can be cancelled"] = function()
		local game, server, clients = started(1, { buy = { perSecond = 2, timeout = 3 } })
		local net, got, answered = game.clients[1].net, {}, 0
		local function ask()
			return net.ask(clients[1].buy, { target = 1, x = 0, y = 0, z = 0 }):andThen(function(value) table.insert(got, value) end, function(why) table.insert(got, why) end)
		end
		ask()
		game.step(2, 1)
		same(got, {}, "too early")
		game.step(1, 1.1)
		same(got, { "no answer in time" }, "time limit")
		game.step(1, 2)
		-- The question still waits at the server, but its time is over.
		game.server.net.answer(server.buy, function()
			answered += 1
			return 5
		end)
		game.step(2)
		same(answered, 0, "too late to answer")
		table.clear(got)
		game.step(1, 5)
		local refused = 0
		game.server.net.onRefused(function(_, reason, name)
			assert(reason == "too many" and name == "net.buy")
			refused += 1
		end)
		for _ = 1, 3 do
			ask()
		end
		game.step(4)
		table.sort(got, function(a, b) return tostring(a) < tostring(b) end)
		same(got, { 5, 5, "too many requests" }, "too many")
		same(refused, 1, "refused")
		game.step(1, 5)
		table.clear(got)
		net.ask(clients[1].buy, { target = 1, x = 0, y = 0, z = 0 }):andThen(function() table.insert(got, "came") end):cancel()
		game.step(3)
		game.step(5, 1)
		same(got, {}, "cancelled")
		quiet(game)
	end

	tests["a request without a value or an answer"] = function()
		local game, server, clients = started()
		local got, asked = {}, 0
		game.server.net.answer(server.stop, function(_, value)
			assert(value == nil)
			asked += 1
		end)
		game.clients[1].net.ask(clients[1].stop):andThen(function(value) table.insert(got, `done {value}`) end)
		game.clients[1].net.send(clients[1].empty)
		game.step(4)
		same({ asked, got }, { 1, { "done nil" } }, "answers")
		same({ game.calls[1].bytes, game.calls[2].bytes }, { 3 + 1, 4 }, "bytes")
		quiet(game)
	end

	tests["a request takes a number that is free"] = function()
		local game, _, clients = started(1, { buy = { timeout = 100 } })
		local net = game.clients[1].net
		local state = net.state
		local aim = { target = 1, x = 0, y = 0, z = 0 }
		net.ask(clients[1].buy, aim)
		assert(state.asks[1])
		state.lastAsk = 0
		net.ask(clients[1].buy, aim)
		assert(state.asks[2] and state.lastAsk == 2)
		state.lastAsk = 65535
		net.ask(clients[1].buy, aim)
		assert(state.asks[0] and state.lastAsk == 0)
		for id = 0, 65535 do
			state.asks[id] = state.asks[id] or {}
		end
		fails(function() net.ask(clients[1].buy, aim) end, "net.buy: 65536 requests are still open")
	end

	tests["a second copy of the library on the server is an error"] = function()
		local game = started()
		local ok, why = pcall(load, game, game.again())
		assert(not ok and string.find(tostring(why), "loaded the library twice on the server", 1, true), why)
	end

	tests["a player who leaves is forgotten"] = function()
		local game, server, clients = started(2, { shoot = { perSecond = 5 } })
		local net, leaving = game.server.net, game.clients[1]
		local count, finished = 0, false
		net.on(server.hit, function() count += 1 end)
		net.answer(server.buy, function()
			game.task.wait(2)
			finished = true
			return 1
		end)
		leaving.net.ask(clients[1].buy, { target = 1, x = 0, y = 0, z = 0 })
		leaving.net.send(clients[1].shoot, { target = 1, x = 0, y = 0, z = 0 })
		leaving.net.send(clients[1].hit, 1)
		game.step(2)
		leaving.net.send(clients[1].hit, 1)
		game.step()
		game.leave(leaving, function() net.sendTo(server.show, leaving.player, 1) end)
		net.sendTo(server.show, leaving.player, 1)
		net.sendAll(server.show, 1)
		table.clear(game.calls)
		game.step(4, 1)
		same(count, 1, "nothing after leaving")
		assert(finished, "the answer")
		for _, call in game.calls do
			assert(call.to == "all" or call.to.player ~= leaving.player, "sent to one who left")
		end
		for _, part in { "peers", "holding" } do
			assert(net.state[part][leaving.player] == nil, part)
		end
		-- What waited from this player, `shoot`, takes no memory and is not given out any more.
		same(#server.shoot.waiting, 0, "still waiting")
		net.on(server.shoot, function() error("from one who left") end)
		game.step(2)
		quiet(game)
	end

	tests["a call that is bad anywhere is dropped whole, and the game is told"] = function()
		local game, server, clients = started(2)
		local net, seen, refused = game.server.net, 0, {}
		for _, name in { "hit", "shoot", "empty", "list" } do
			net.on(server[name], function() seen += 1 end)
		end
		net.onRefused(function(player, reason, name)
			assert(player == game.clients[1].player)
			table.insert(refused, `{name}: {reason}`)
		end)
		net.onRefused(function() error("a listener that is broken") end)
		-- What an honest client packs, for the start of each call: hit 1.
		local number = {}
		for i, name in NAMES do
			number[string.sub(name, 5)] = string.char(i)
		end
		local hit = `{number.hit}\1`
		local function shoot(x, y, z) return `{number.shoot}{string.pack("<I2fff", 1, x, y, z)}` end
		local nan, inf = 0 / 0, math.huge
		for _, case in {
			{ "not a buffer", "nil", nil },
			{ "a string", "nil", "text" },
			{ "a table", "nil", { 1, 2 } },
			{ "a number", "nil", 5 },
			{ "an unknown message", "nil: unknown message", `{hit}\200` },
			{ "number zero", "nil: unknown message", `{hit}\0` },
			{ "one that only the server sends", "nil: unknown message", `{hit}{number.show}\1` },
			{ "cut short", "net.shoot: too short", `{hit}{string.sub(shoot(1, 2, 3), 1, 14)}` },
			{ "nothing after the number", "net.hit: too short", `{hit}{number.hit}` },
			{ "NaN", "net.shoot: aim: not finite", `{hit}{shoot(1, nan, 1)}` },
			{ "infinity", "net.shoot: aim: not finite", `{hit}{shoot(inf, 1, 1)}` },
			{ "minus infinity", "net.shoot: aim: not finite", `{hit}{shoot(1, 1, -inf)}` },
			{ "a list with more entries than bytes", "net.list: too short", `{hit}{number.list}\232\3` },
			{ "a list that is too long", "net.list: too long", `{hit}{number.list}\233\3{string.rep("a", 1001)}` },
			{ "a question without its number", "net.buy: too short", `{hit}{number.buy}\1` },
			{ "a question without its value", "net.buy: too short", `{hit}{number.buy}\1\0\1` },
			{ "a bad one before good ones", "net.shoot: aim: not finite", `{shoot(nan, 1, 1)}{hit}{hit}` },
		} :: { { any } } do
			table.clear(refused)
			local text = case[3]
			game.cheat(game.clients[1], if type(text) == "string" and text ~= "text" then buffer.fromstring(text) else text)
			game.step()
			same(#refused, 1, `{case[1]}: how often refused`)
			assert(string.sub(refused[1], 1, #case[2]) == case[2], `{case[1]}: {refused[1]}`)
			same(seen, 0, `{case[1]}: messages`)
		end
		table.clear(refused)
		game.cheat(game.clients[1], buffer.fromstring(hit), "not a list")
		game.cheat(game.clients[1], buffer.fromstring(hit), { 1, "x", { 2 } })
		game.cheat(game.clients[1], buffer.fromstring(hit), nil, "more", 5)
		game.cheat(game.clients[1], buffer.create(0))
		game.step()
		same(refused, { "nil: not a list of instances" }, "beside the buffer")
		same(seen, 2, "the good ones")
		-- Nobody is kicked, and an honest call of the same player still comes.
		game.clients[1].net.send(clients[1].hit, 1)
		game.step(2)
		same(seen, 3, "after all that")
		same(#game.warnings, 0, "warnings")
	end

	tests["random bytes never give an error"] = function()
		local game, server, clients = started(1, { shoot = { perSecond = 50 } })
		local net = game.server.net
		for _, name in { "hit", "shoot", "empty", "list" } do
			net.on(server[name], function(_, value)
				if name == "shoot" then
					assert(value.x - value.x == 0 and value.y - value.y == 0 and value.z - value.z == 0)
				end
			end)
		end
		net.answer(server.buy, function() return 1 end)
		local refused = 0
		net.onRefused(function() refused += 1 end)
		math.randomseed(1)
		for _ = 1, 5000 do
			local size = math.random(0, 40)
			local data = buffer.create(size)
			for at = 0, size - 1 do
				buffer.writeu8(data, at, if math.random() < 0.7 then math.random(0, 10) else math.random(0, 255))
			end
			game.cheat(game.clients[1], data)
		end
		game.step(3)
		assert(refused > 1000)
		quiet(game)
		local seen = 0
		net.on(server.hit, function() seen += 1 end)
		game.clients[1].net.send(clients[1].hit, 1)
		game.step(2)
		same(seen, 1, "an honest call after that")
	end

	tests["what waits for a file cannot fill the memory of the server"] = function()
		local game = world(1)
		local refused = 0
		local hit = game.server.net.toServer("net.hit", U8[1], U8[2], U8[3])
		game.server.net.onRefused(function() refused += 1 end)
		game.server.net.on(hit, function() end)
		load(game, game.clients[1])
		game.step(2)
		for _ = 1, 300 do
			local data = buffer.create(1000)
			buffer.writeu8(data, 0, 8)
			game.cheat(game.clients[1], data)
		end
		game.step(2)
		same(refused, 210, "refused")
		game.step(12, 1)
		assert(next(game.server.net.state.holding) == nil, "still waiting")
		-- Calls with next to nothing in them cost memory too, and so do instances.
		for _, beside in { {}, table.create(100, 1) } do
			game = world(1)
			refused = 0
			game.server.net.onRefused(function() refused += 1 end)
			for _ = 1, 2000 do
				game.cheat(game.clients[1], buffer.fromstring("\8"), beside)
			end
			game.step(2)
			local kept = #game.server.net.state.holding[game.clients[1].player].held
			same(kept, 100000 // (101 + 20 * #beside), "how many are kept")
			same(refused, 2000 - kept, "how many are refused")
		end
	end

	tests["a call on the wrong side is an error that says so"] = function()
		local game, server, clients = started()
		local net, client, player = game.server.net, game.clients[1].net, game.clients[1].player
		fails(function() net.send(server.hit, 1) end, "net.hit: only a client can send this")
		fails(function() net.ask(server.buy, 1) end, "net.buy: only a client can ask this")
		fails(function() net.on(server.show, print) end, "net.show: only a client can listen to this")
		fails(function() client.on(clients[1].hit, print) end, "net.hit: only the server can listen to this")
		fails(function() client.sendAll(clients[1].show, 1) end, "net.show: only the server can send this")
		fails(function() client.sendTo(clients[1].show, player, 1) end, "net.show: only the server can send this")
		fails(function() client.sendExcept(clients[1].show, player, 1) end, "net.show: only the server can send this")
		fails(function() client.answer(clients[1].buy, print) end, "net.buy: only the server can answer this")
		fails(function() client.onRefused(print) end, "onRefused: only the server refuses messages")
		fails(function() net.toServer("net.other", 0) end, "net.other is not in include/bloodmoon/networking")
	end

	tests["a file that is loaded twice gives the same messages"] = function()
		local game, server, clients = started()
		local seen = 0
		local again = load(game, game.clients[1])
		assert(again.show == clients[1].show and again.buy == clients[1].buy)
		game.clients[1].net.on(again.show, function() seen += 1 end)
		game.server.net.sendAll(server.show, 1)
		game.step(2)
		same(seen, 1, "messages")
		quiet(game)
	end

	tests["more than 255 messages take two bytes for the number"] = function()
		local names = table.clone(NAMES)
		for i = 1, 300 do
			table.insert(names, `a{i}`)
		end
		table.sort(names)
		local game = world(1, { names = names })
		local server, client = load(game, game.server), load(game, game.clients[1])
		local got, seen = nil, nil
		game.server.net.answer(server.buy, function() return 5 end)
		game.server.net.on(server.hit, function(_, value) seen = value end)
		game.step(2)
		game.clients[1].net.send(client.hit, 9)
		game.clients[1].net.ask(client.buy, { target = 1, x = 0, y = 0, z = 0 }):andThen(function(value) got = value end)
		game.step(4)
		same({ got, seen }, { 5, 9 }, "messages")
		same(game.calls[1].bytes, 3 + 18, "bytes")
		local refused
		game.server.net.onRefused(function(_, reason) refused = reason end)
		game.cheat(game.clients[1], buffer.create(1))
		game.step()
		same(refused, "too short", "half a number")
		quiet(game)
	end

	tests["nothing is made or sent while the game does not run"] = function()
		local game = world(1, { isEditing = true })
		local side = game.clients[1]
		local net = load(game, side)
		side.net.send(net.hit, 1)
		same(side.net.state.server.packet.at, 0, "bytes that nobody takes")
		local stop = side.net.on(net.show, print)
		game.step(20, 1)
		stop()
		same(#game.calls, 0, "calls")
		quiet(game)
	end

	local names = {}
	for name in tests do
		table.insert(names, name)
	end
	table.sort(names)
	local wrong = 0
	for _, name in names do
		local ok, why = pcall(tests[name])
		if not ok then
			wrong += 1
			print(`{name}\n  {why}`)
		end
	end
	assert(wrong == 0, `{wrong} of {#names} tests fail`)
end
