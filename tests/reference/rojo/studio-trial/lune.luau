-- Runs Bloodmoon's plugin and the witness in Lune, with the plugin's stand-in for Studio: `lune run lune.luau PLACE PORT TOKEN VERSION`.
-- It is for trying the script of the trial, and says nothing of Studio.
local fs = require("@lune/fs")
local net = require("@lune/net")
local process = require("@lune/process")
local roblox = require("@lune/roblox")
local serde = require("@lune/serde")
local task = require("@lune/task")
local DateTime = require("@lune/datetime")

local link = require("../../../../packages/rojo/studio/luau/link")
local make_studio = require("../../../../packages/rojo/studio/tests/stand_in").make
local witness: any = require("./witness")

local place, port, token, version = table.unpack(process.args)
local game: any = roblox.deserializePlace(fs.readFile(place))
local DEFAULTS: any = { Workspace = { Gravity = 196.2 } }

local studio, seen = make_studio(game, {
	now = 0,
	spawn = task.spawn,
	wait = task.wait,
	outside = function(work)
		return work()
	end,
})
studio.clock = os.clock
studio.reset = function(instance, property)
	instance[property] = assert(DEFAULTS[instance.ClassName] and DEFAULTS[instance.ClassName][property], "Lune does not know the default")
end
studio.ask = function(address)
	local is_done, reply = pcall(net.request, { url = address, method = "GET" })
	if not is_done then
		return false, `ConnectFail: {reply}`
	end
	return reply.ok, if reply.ok then reply.body else `HTTP {reply.statusCode} {reply.statusMessage}`
end
studio.connect = function(address, on)
	local socket = net.socket(address)
	local is_closed = false
	local function close()
		if not is_closed then
			is_closed = true
			on.closed("")
		end
	end
	task.spawn(function()
		task.wait()
		on.opened()
		while not is_closed do
			local is_done, message = pcall(socket.next, socket)
			if not is_done or message == nil then
				break
			end
			on.message(message)
		end
		close()
	end)
	return {
		send = function(text)
			socket:send(text, false)
		end,
		close = function()
			pcall(socket.close, socket)
			close()
		end,
	}
end

-- What each step has changed: the scripts, and what stood where.
local steps = {}
local function snapshot()
	local all = {}
	for _, instance in game:GetDescendants() do
		all[instance] = { parent = instance.Parent, source = if instance:IsA("LuaSourceContainer") then instance.Source else nil }
	end
	return all
end
local begin_step = studio.begin_step
studio.begin_step = function(name)
	table.insert(steps, snapshot())
	return begin_step(name)
end

-- What the plugin's window would show.
local shown = ""
local connection
connection = link.make(studio, version, function()
	local state = connection.state
	local now = serde.encode("json", { state.status, state.trouble or "", state.note or "", state.failed })
	if now ~= shown then
		shown = now
		print(now)
	end
end)

local acts: any = {
	yes = function()
		while not connection.state.question do
			task.wait(0.05)
		end
		connection.answer(true)
	end,
	type = function(q)
		local at = game
		for _, name in q.way do
			at = at:FindFirstChild(name)
		end
		seen.editors[at] ..= q.text
		at.Source = seen.editors[at]
	end,
	reconnect = function()
		connection.disconnect()
		task.wait(1)
		connection.connect()
	end,
	undo = function()
		for instance, was in table.remove(steps) :: any do
			instance.Parent = was.parent
			if was.source and instance.Source ~= was.source then
				instance.Source = was.source
				if seen.editors[instance] then
					seen.editors[instance] = was.source
				end
			end
		end
	end,
}

task.spawn(connection.run)
witness({
	game = game,
	version = "Lune",
	probes = {},
	is_edit = function()
		return true
	end,
	playing = function()
		return "Lune does not play"
	end,
	now = function()
		return DateTime.now().unixTimestampMillis
	end,
	wait = task.wait,
	ask = function(said)
		local reply = net.request({ url = `http://127.0.0.1:{port}/{token}`, method = "POST", body = serde.encode("json", said) })
		assert(reply.ok, reply.statusMessage)
		return serde.decode("json", reply.body)
	end,
	open = function(script)
		seen.editors[script] = script.Source
		return true
	end,
	editor = function(script)
		return seen.editors[script]
	end,
	person = function(q)
		task.spawn(acts[q["do"]], q)
		return true
	end,
})
