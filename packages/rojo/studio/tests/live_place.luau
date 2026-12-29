-- A place with the plugin in it, over real sockets, for `live.mjs`. That writes a line of JSON for each thing it wants:
-- `{ "port": 34872, "to": 5000 }` puts a program at one of the plugin's ports, `{ "code": "..." }` runs Luau with `w` below,
-- and the answer is a line with `= ` in front.
local fs = require("@lune/fs")
local link = require("../luau/link")
local luau = require("@lune/luau")
local net = require("@lune/net")
local roblox = require("@lune/roblox")
local same_place = require("./same_place")
local serde = require("@lune/serde")
local stand_in = require("./stand_in")
local stdio = require("@lune/stdio")
local task = require("@lune/task")
local view = require("../luau/view")

local w: any = { ports = {}, sockets = {}, applied = {}, trees = 0, failed = {}, game = roblox.Instance.new("DataModel"), roblox = roblox }
local studio, seen = stand_in.make(w.game, stand_in.real_time())
w.studio, w.seen = studio, seen

-- The address at the port that the program really has. The plugin asks five fixed ones, and others on this machine may have those.
local function real(address: string): string?
	local port = string.match(address, ":(%d+)/") :: string
	local to = w.ports[port]
	return if to then (string.gsub(address, ":" .. port .. "/", `:{to}/`, 1)) else nil
end

studio.ask = function(address)
	local at = real(address)
	if not at then
		return false, "HttpError: ConnectFail"
	end
	local is_done, reply = pcall(net.request, { url = at, method = "GET" })
	if not is_done then
		return false, "HttpError: ConnectFail"
	elseif not reply.ok then
		return false, `HTTP {reply.statusCode} {reply.statusMessage}`
	end
	if string.find(address, "/tree$") then
		w.trees += 1
	end
	return true, reply.body
end

studio.connect = function(address, on)
	local socket: any = nil
	local is_closed = false
	local own: any = {}
	-- Ends it as when the network breaks: the plugin only hears that it is over.
	function own.cut()
		if socket and not is_closed then
			is_closed = true
			pcall(socket.close, socket)
			on.closed("")
		end
	end
	table.insert(w.sockets, own)
	task.defer(function()
		local at = real(address)
		local is_open, made = pcall(net.socket, at or "ws://127.0.0.1:9")
		if not is_open then
			on.closed("refused")
			return
		end
		socket = made
		if is_closed then
			pcall(socket.close, socket)
			return
		end
		on.opened()
		while true do
			local is_done, message = pcall(socket.next, socket)
			if is_closed then
				return
			elseif not is_done or message == nil then
				is_closed = true
				on.closed("")
				return
			end
			on.message(message)
		end
	end)
	return {
		send = function(text)
			local said = serde.decode("json", text)
			if said.applied then
				table.insert(w.applied, said.applied)
				for _, failure in said.failed do
					table.insert(w.failed, failure.what)
				end
			end
			if socket and not is_closed then
				socket:send(text, false)
			end
		end,
		close = function()
			is_closed = true
			if socket then
				pcall(socket.close, socket)
			end
		end,
	}
end

-- An instance by its path, as `ReplicatedStorage.a`.
function w.at(path: string): any
	local at = w.game
	for _, name in string.split(path, ".") do
		at = if at then at:FindFirstChild(name) else nil
	end
	return at
end

-- Something the person makes: its name begins with `Mine`.
function w.add(path: string, class: string, name: string): any
	local instance = roblox.Instance.new(class)
	instance.Name = name
	instance.Parent = w.at(path)
	return instance
end

function w.cut()
	for _, socket in w.sockets do
		socket.cut()
	end
	table.clear(w.sockets)
end

-- Studio opens, with the place as it is.
function w.open()
	w.link = link.make(studio, "test", function() end)
	task.spawn(w.link.run)
end

function w.close()
	w.link.stop()
end

function w.state(): any
	local state = w.link.state
	local v = view.of(w.link)
	return {
		status = state.status, project = if state.project then state.project.name else nil, question = state.question,
		applied = w.applied, failed = w.failed, trees = w.trees, steps = seen.steps, lines = v.lines, problems = v.problems,
	}
end

function w.different(file: string): { string }
	return same_place(w.game, roblox.deserializePlace(fs.readFile(file)), function(instance)
		return string.find(instance.Name, "^Mine") ~= nil
	end)
end

while true do
	local is_there, line = pcall(stdio.readLine)
	if not is_there or line == "" then
		break
	end
	local asked = serde.decode("json", line)
	local answer
	if asked.port then
		w.ports[tostring(asked.port)] = asked.to
	else
		local is_done, value = pcall(function()
			local got = luau.load(asked.code, { debugName = "asked", environment = { w = w, seen = seen, roblox = roblox }, injectGlobals = true })()
			-- In here too, so that what is no JSON is an error and not a silence.
			return serde.encode("json", { value = got })
		end)
		answer = if is_done then value else serde.encode("json", { error = tostring(value) })
	end
	stdio.write(`= {answer or "{}"}\n`)
end
