-- The connection, with a program and a clock made by hand: finding it, asking, applying in order, and all that can break.
local roblox = require("@lune/roblox")
local check = require("./check")
local link = require("../luau/link")
local packets = require("./packets")
local serde = require("@lune/serde")
local stand_in = require("./stand_in")
local view = require("../luau/view")

local same, has = check.same, check.has

-- What a program serves: the code of modules in ReplicatedStorage, by name. Every module keeps its id.
local function program(world: any, port: number, session: string, name: string?)
	local p: any = { port = port, session = session, number = 0, changes = {}, code = {}, ids = {}, last_id = 100, sockets = {}, said = {}, trees = 0,
		info = { protocol = 1, version = "1", session = session, project = name or "game" } }
	function p.tree()
		p.trees += 1
		local storage: any = { class = "ReplicatedStorage", id = "2" }
		local names = {}
		for module in p.code do
			table.insert(names, module)
		end
		table.sort(names)
		for _, module in names do
			table.insert(storage, { class = "ModuleScript", name = module, id = p.ids[module], code = p.code[module] })
		end
		return packets.pack(p.number, packets.tree({ class = "DataModel", id = "1", name = "game", storage }))
	end
	-- Changes the code of a module, makes it, or with nil removes it.
	function p.edit(module: string, code: string?)
		p.number += 1
		local packet
		if not code then
			packet = packets.pack(p.number, {}, { p.ids[module] })
			p.ids[module] = nil
		elseif p.code[module] then
			packet = packets.pack(p.number, { { id = p.ids[module], code = code } })
		else
			p.last_id += 1
			p.ids[module] = tostring(p.last_id)
			packet = packets.pack(p.number, { { id = p.ids[module], new = true, parent = "2", class = "ModuleScript", name = module, code = code } })
		end
		p.code[module] = code
		p.changes[p.number] = packet
		for _, socket in p.sockets do
			socket.give(packet)
		end
	end
	-- Ends every connection, as when the program is stopped.
	function p.cut()
		local sockets = p.sockets
		p.sockets = {}
		for _, socket in sockets do
			socket.on.closed("")
		end
	end
	function p.quit()
		world.programs[port] = nil
		p.cut()
	end
	world.programs[port] = p
	return p
end

-- A place, the plugin in it, and the programs that listen.
local function start(before: ((world: any) -> ())?)
	local world: any = { programs = {}, asked = 0, drawn = 0 }
	local time = stand_in.time()
	world.game = roblox.Instance.new("DataModel")
	world.storage = world.game:GetService("ReplicatedStorage")
	world.time = time
	local studio, seen = stand_in.make(world.game, time)
	world.studio, world.seen = studio, seen

	studio.ask = function(address)
		world.asked += 1
		local port, way = string.match(address, "^http://localhost:(%d+)/bloodmoon(.*)$")
		local p = world.programs[tonumber(port)]
		time.wait(if p then 0.01 else world.delay or 0.01)
		if world.ask_error then
			return false, world.ask_error
		elseif not p then
			return false, "HttpError: ConnectFail"
		elseif way == "" then
			return true, serde.encode("json", p.info)
		elseif way == "/tree" then
			return true, p.tree()
		end
		return false, "HTTP 404 Not Found"
	end
	studio.connect = function(address, on)
		if world.connect_error then
			error(world.connect_error, 0)
		end
		local port, session, after = string.match(address, "^ws://localhost:(%d+)/bloodmoon/changes%?session=([^&]+)&after=(%d+)$")
		assert(port, address)
		local p = world.programs[tonumber(port)]
		local socket: any = { on = on }
		function socket.give(message)
			time.spawn(function()
				time.wait(0.01)
				if not socket.is_closed then
					on.message(if world.spoil then world.spoil(message) else message)
				end
			end)
		end
		time.spawn(function()
			time.wait(0.01)
			if not p then
				on.closed("refused")
				return
			elseif p.is_deaf then
				return
			end
			on.opened()
			if session ~= p.session or p.forgets then
				p.forgets = nil
				on.message('{"again":true}')
				on.closed("")
				return
			end
			table.insert(p.sockets, socket)
			for i = tonumber(after) + 1, p.number do
				socket.give(p.changes[i])
			end
		end)
		return {
			send = function(text)
				local said = serde.decode("json", text)
				table.insert(p.said, said)
				if said.here and not p.is_mute then
					socket.give(serde.encode("json", { here = p.number }))
				end
			end,
			close = function()
				if socket.is_closed then
					return
				end
				socket.is_closed = true
				local at = table.find(p.sockets, socket)
				if at then
					table.remove(p.sockets, at)
				end
			end,
		}
	end
	if before then
		before(world)
	end
	-- The plugin begins again, as when Studio is opened: the place is as it was saved.
	function world.open()
		world.link = link.make(studio, "1", function()
			world.drawn += 1
		end)
		world.state = world.link.state
		time.spawn(world.link.run)
	end
	function world.view()
		return view.of(world.link)
	end
	function world.press(text)
		for _, button in world.view().buttons do
			if string.find(button.text, text, 1, true) then
				button.press()
				return
			end
		end
		error(`no button {text}`, 2)
	end
	-- What a program was told is applied, the numbers.
	function world.applied(p)
		local list = {}
		for _, said in p.said do
			if said.applied then
				table.insert(list, said.applied)
			end
		end
		return list
	end
	world.open()
	return world
end

local function with(code: { [string]: string }, name: string?)
	return function(world)
		world.p = program(world, 34872, "one", name)
		for module, text in code do
			world.p.edit(module, text)
		end
	end
end

-- Connected, after a yes.
local function connected(code: { [string]: string }): any
	local w = start(with(code))
	w.time.pass(3)
	w.link.answer(true)
	w.time.pass(1)
	same(w.state.status, "connected")
	return w
end

local tests = {}

tests["it asks before the first change, and only once"] = function()
	local w = start(with({ a = "1", b = "2" }))
	w.time.pass(5)
	same(w.state.status, "asking")
	same(#w.storage:GetChildren(), 0)
	local v = w.view()
	same({ v.title, v.lines, v.is_urgent }, { "Connect to game?", { "This adds 2 instances, changes 0 and removes 0." }, true })
	-- What is edited meanwhile comes after the yes.
	w.p.edit("a", "3")
	w.time.pass(5)
	same(#w.storage:GetChildren(), 0)
	w.press("Yes")
	w.time.pass(1)
	same(w.state.status, "connected")
	same(check.lines(w.storage), "ModuleScript a: 3\nModuleScript b: 2")
	same(w.applied(w.p), { 2, 3 })
	same(w.seen.steps, 2)
	-- The program begins again: there is nothing to ask any more.
	w.p.quit()
	w.time.pass(1)
	same(w.state.status, "looking")
	w.p = program(w, 34873, "two")
	w.p.edit("a", "4")
	w.time.pass(3)
	same(w.state.status, "connected")
	same(check.lines(w.storage), "ModuleScript a: 4")
	same(w.applied(w.p), { 1 })
end

tests["no changes nothing, until it is asked again"] = function()
	local w = start(with({ a = "1" }))
	w.time.pass(3)
	w.press("No")
	w.time.pass(30)
	same({ w.state.status, #w.storage:GetChildren(), w.view().title }, { "off", 0, "Disconnected" })
	w.press("Connect")
	w.time.pass(3)
	same(w.state.status, "asking")
	-- The program goes while the question stands: so does the question.
	w.p.quit()
	w.time.pass(3)
	same({ w.state.status, w.state.question }, { "looking" })
end

tests["it asks again only for what is the person's own"] = function()
	local w = connected({ a = "1", b = "2" })
	local mine = roblox.Instance.new("Part")
	mine.Name = "Mine"
	mine.Parent = w.storage
	-- Ours goes without a word, while the program is away.
	w.p.quit()
	w.time.pass(1)
	w.p = program(w, 34872, "two")
	w.p.edit("a", "1")
	w.time.pass(3)
	same(w.state.status, "asking")
	same(w.view().lines, { "This adds 0 instances, changes 0 and removes 2.", "Not in the project, so it would be removed: ReplicatedStorage.Mine" })
	same(check.lines(w.storage), "Part Mine\nModuleScript a: 1\nModuleScript b: 2")
	mine.Parent = nil
	w.p.quit()
	w.p = program(w, 34872, "three")
	w.p.edit("a", "1")
	w.time.pass(5)
	same(w.state.status, "connected")
	same(check.lines(w.storage), "ModuleScript a: 1")
end

tests["something new of the person's while the question stands is asked again"] = function()
	local w = start(with({ a = "1" }))
	local function own(name)
		local part = roblox.Instance.new("Part")
		part.Name = name
		part.Parent = w.storage
	end
	own("One")
	w.time.pass(3)
	same(w.state.question.foreign, { "ReplicatedStorage.One" })
	own("Two")
	w.press("Yes")
	w.time.pass(1)
	same({ w.state.status, w.state.question.foreign_count }, { "asking", 2 })
	w.press("Yes")
	w.time.pass(1)
	same(check.lines(w.storage), "ModuleScript a: 1")
end

tests["a published place remembers its project"] = function()
	local w = start(function(world)
		world.seen.place_id = 123
		with({ a = "1" }, 'odd "name"|\\.')(world)
	end)
	w.time.pass(3)
	w.press("Yes")
	w.time.pass(1)
	w.link.stop()
	w.time.pass(5)
	w.open()
	w.time.pass(3)
	same(w.state.status, "connected")
	same(string.match(w.seen.settings.place_123, "^[%w%% ]+$") ~= nil, true, "no sign that harms Studio's settings")
	w.link.stop()
	w.time.pass(5)
	-- In a new run nobody knows whose an instance is, so what goes is asked.
	w.p.edit("a", nil)
	w.p.edit("b", "2")
	w.open()
	w.time.pass(3)
	same({ w.state.status, w.state.question.foreign }, { "asking", { "ReplicatedStorage.a" } })
	-- Another place knows nothing of it.
	w.link.stop()
	w.time.pass(5)
	w.seen.place_id = 124
	w.open()
	w.time.pass(3)
	same(w.state.status, "asking")
end

tests["changes come in order, one step for undo each"] = function()
	local w = connected({ a = "0" })
	local script = w.storage.a
	-- An editor that takes its time, and more changes meanwhile.
	w.seen.editors[script] = "0"
	for i = 1, 20 do
		w.p.edit("a", tostring(i))
		if i % 3 == 0 then
			w.time.pass(0.005)
		end
	end
	w.p.edit("b", "new")
	w.time.pass(3)
	same({ script.Source, w.storage.b.Source, w.seen.steps, w.seen.open_steps }, { "20", "new", 22, 0 })
	local list = w.applied(w.p)
	for i = 2, #list do
		same(list[i], list[i - 1] + 1)
	end
	same(#list, 22)
	-- Without undo it goes on all the same.
	w.seen.no_steps = true
	w.p.edit("a", "21")
	w.time.pass(1)
	same({ script.Source, w.seen.steps }, { "21", 22 })
end

tests["a connection that breaks goes on where it was"] = function()
	local w = connected({ a = "1" })
	w.p.cut()
	w.p.edit("a", "2")
	w.p.edit("c", "3")
	w.time.pass(3)
	same({ w.state.status, w.p.trees }, { "connected", 1 })
	same(check.lines(w.storage), "ModuleScript a: 2\nModuleScript c: 3")
	same(w.applied(w.p), { 1, 2, 3 })
	-- When what came after is forgotten, all is compared, without a question.
	w.p.cut()
	w.p.edit("a", "4")
	w.p.edit("c", nil)
	w.p.forgets = true
	w.time.pass(5)
	same({ w.state.status, w.p.trees }, { "connected", 2 })
	same(check.lines(w.storage), "ModuleScript a: 4")
end

tests["silence of 15 seconds is the end"] = function()
	local w = connected({ a = "1" })
	w.time.pass(60)
	same(w.state.status, "connected")
	w.p.is_mute = true
	w.p.is_deaf = true
	w.time.pass(27)
	same(w.state.status ~= "connected", true)
	w.p.is_mute, w.p.is_deaf = false, false
	w.p.sockets = {}
	w.p.edit("a", "2")
	w.time.pass(20)
	same({ w.state.status, w.storage.a.Source, w.state.trouble }, { "connected", "2" })
end

tests["it says that it is here"] = function()
	local w = connected({ a = "1" })
	local function here()
		local n = 0
		for _, said in w.p.said do
			n += if said.here then 1 else 0
		end
		return n
	end
	local before = here()
	w.time.pass(100)
	same(here() - before >= 9 and here() - before <= 10, true, "about every 10 seconds")
	same(w.p.said[#w.p.said].here, 1)
end

tests["changes that do not get through are read another way"] = function()
	local w = connected({ a = "1" })
	-- They are damaged.
	w.spoil = function(message)
		return if string.sub(message, 1, 2) == '{"' then message else string.gsub(message, "[^%g ]", "?")
	end
	w.p.edit("a", "2")
	w.time.pass(2)
	same(w.storage.a.Source, "2")
	has(w.view().lines[3], "the whole project is read each time")
	-- They never arrive, and only the number says so.
	w.spoil = function(message)
		return if string.sub(message, 1, 2) == '{"' then message else '{"nothing":1}'
	end
	w.p.edit("a", "3")
	w.time.pass(25)
	same(w.storage.a.Source, "3")
	same(w.applied(w.p)[3], 3)
end

tests["a hole in the numbers has all read again"] = function()
	local w = connected({ a = "1" })
	w.p.number += 1
	w.p.code.a = "2"
	w.p.edit("b", "3")
	w.time.pass(2)
	same(check.lines(w.storage), "ModuleScript a: 2\nModuleScript b: 3")
end

tests["what the person did to our instances is made good with the next change"] = function()
	local w = connected({ a = "1", b = "2" })
	w.storage.a.Parent = nil
	w.p.edit("a", "2")
	w.time.pass(2)
	same(check.lines(w.storage), "ModuleScript a: 2\nModuleScript b: 2")
	local own = roblox.Instance.new("Part")
	own.Parent = w.storage
	w.storage.b.Parent = nil
	w.p.edit("b", "3")
	w.time.pass(2)
	-- What is the person's own stays: nobody was asked.
	same(#w.storage:GetChildren(), 3)
end

tests["two projects: the person says which, then the place knows"] = function()
	local w = start(function(world)
		world.a = program(world, 34872, "one", "first")
		world.b = program(world, 34875, "two", "second")
		world.b.edit("a", "1")
	end)
	w.time.pass(5)
	same({ w.state.status, #w.view().buttons }, { "choosing", 2 })
	w.press("second (port 34875)")
	w.time.pass(3)
	same(w.state.question.project, "second")
	w.press("Yes")
	w.time.pass(1)
	same(w.storage.a.Source, "1")
	w.b.cut()
	w.time.pass(5)
	same({ w.state.status, w.state.project.name }, { "connected", "second" })
	-- Another run of the same project is the one this place had last.
	w.b.quit()
	w.b = program(w, 34873, "three", "second")
	w.time.pass(5)
	same({ w.state.status, w.state.project.name }, { "connected", "second" })
end

tests["a project for other places is not taken"] = function()
	local w = start(function(world)
		world.seen.place_id = 5
		with({ a = "1" })(world)
		world.p.info.placeIds = { 6, 7 }
	end)
	w.time.pass(5)
	same(w.state.status, "looking")
	has(w.view().lines[2], "game on port 34872 is not for this place")
	w.p.info.placeIds = { 5 }
	w.p.info.blockedPlaceIds = { 5 }
	w.time.pass(5)
	same(w.state.status, "looking")
	w.p.info.blockedPlaceIds = nil
	w.p.info.placeId, w.p.info.gameId = 9, 10
	w.time.pass(5)
	same({ w.state.status, w.seen.taken }, { "asking" })
	w.press("Yes")
	w.time.pass(1)
	same(w.seen.taken, { 9, 10 })
end

tests["another protocol, another version, and what is no program of ours"] = function()
	local w = start(with({ a = "1" }))
	w.p.info.protocol = 2
	w.time.pass(5)
	has(w.view().lines[2], "does not speak with this version of the plugin")
	w.p.info.protocol = 1
	w.p.info.version = "2"
	w.time.pass(5)
	w.link.answer(true)
	w.time.pass(2)
	has(w.view().lines[3], "bloodmoon 2 is running, and this plugin is from 1. Restart Studio")
	local other = start(function(world)
		program(world, 34874, "x").info = { hello = "world" }
	end)
	other.time.pass(5)
	same({ other.state.status, other.state.note, other.state.trouble }, { "looking" })
end

tests["what Studio does not allow is said"] = function()
	local w = start(with({ a = "1" }))
	w.ask_error = "HttpError: ConnectFail"
	w.time.pass(5)
	same(w.view().problems, {})
	w.ask_error = "HttpError: ConnectionClosed"
	w.time.pass(5)
	same(w.view().problems, {})
	w.ask_error = "The user has denied the permission for this plugin"
	w.time.pass(5)
	same(w.view().problems, { "The user has denied the permission for this plugin" })
	w.ask_error = nil
	w.connect_error = "WebSockets are not enabled"
	w.time.pass(12)
	same(w.view().problems, { "Studio cannot open the connection for changes: WebSockets are not enabled" })
	same(#w.storage:GetChildren(), 0)
	w.connect_error = nil
	w.time.pass(5)
	same(w.state.status, "asking")
end

tests["the five ports are asked at once, and no round begins before the last is over"] = function()
	local w = start(function(world)
		world.delay = 2
	end)
	w.time.pass(1)
	same(w.asked, 5)
	w.time.pass(2.5)
	same(w.asked, 5)
	w.time.pass(1)
	same(w.asked, 10)
end

tests["a program that has answered does not wait for the ports where nobody is"] = function()
	local w = start(function(world)
		world.delay = 2
		with({ a = "1" })(world)
	end)
	w.time.pass(1)
	same(w.state.status, "asking")
end

tests["undo of a change from the files is said, and connecting again brings it back"] = function()
	local w = connected({ a = "1" })
	w.p.edit("b", "2")
	w.time.pass(1)
	w.storage.b.Parent = nil
	w.seen.undo("Move")
	same(w.state.note, nil)
	w.seen.undo("Bloodmoon")
	has(w.view().lines[#w.view().lines], "Undo took back a change that came from your files.")
	-- What the person has made since is not asked about, and stays.
	local own = roblox.Instance.new("Folder")
	own.Parent = w.storage
	w.press("Disconnect")
	w.time.pass(1)
	w.press("Connect")
	w.time.pass(3)
	same({ w.state.status, w.storage.b.Source, own.Parent == w.storage, w.state.note == nil }, { "connected", "2", true, true })
	local trees = w.p.trees
	w.p.cut()
	w.time.pass(3)
	same({ w.state.status, w.p.trees }, { "connected", trees })
end

tests["nothing happens in a playtest"] = function()
	local w = connected({ a = "1" })
	w.seen.is_edit = false
	w.p.edit("a", "2")
	w.time.pass(5)
	same(w.storage.a.Source, "1")
	w.seen.is_edit = true
	w.time.pass(1)
	same(w.storage.a.Source, "2")
end

tests["a plugin that is thrown away in the middle of a change leaves no step open"] = function()
	local w = connected({ a = "1" })
	w.seen.editors[w.storage.a] = "1"
	w.seen.editor_hangs = true
	w.p.edit("a", "2")
	w.time.pass(1)
	same(w.seen.open_steps, 1)
	w.link.stop()
	same({ w.seen.open_steps, #w.p.sockets }, { 0, 0 })
end

tests["disconnect, and connect again"] = function()
	local w = connected({ a = "1" })
	w.press("Disconnect")
	w.time.pass(1)
	w.p.edit("a", "2")
	w.time.pass(10)
	same({ w.storage.a.Source, w.view().title, #w.p.sockets }, { "1", "Disconnected", 0 })
	w.press("Connect")
	w.time.pass(3)
	same({ w.storage.a.Source, w.state.status }, { "2", "connected" })
end

tests["failures are told, shown, and forgotten when it is well again"] = function()
	local w = connected({ a = "1" })
	w.p.number += 1
	local function give(packet)
		w.p.sockets[1].give(packet)
		w.time.pass(1)
	end
	give(packets.pack(2, { { id = "101", name = "a", as = "Folder", loose = { Nope = 1 } } }))
	local said = w.p.said[#w.p.said]
	same({ said.applied, said.failed[1].id, #said.failed }, { 2, "101", 1 })
	has(w.view().problems[1], "ReplicatedStorage.a: Nope: ")
	give(packets.pack(3, { { id = "101", code = "2" } }))
	same(w.view().problems, {})
	same(w.view().lines[2], "Last change at 12:00:00: 1 changed")
end

tests["a project that is a model is said"] = function()
	local w = start(with({}))
	w.p.tree = function()
		return packets.pack(0, packets.tree({ class = "Folder", name = "lib" }))
	end
	w.time.pass(5)
	has(w.view().problems[1], "is a model, not a place")
end

return tests
