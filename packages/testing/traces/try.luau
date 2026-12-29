-- lune run packages/testing/traces/try.luau
--
-- Runs the Luau of `packages/compiler/src/traces/scripts.blood` with stand-ins for what it asks of Roblox: texts are led back as the tests of
-- `packages/compiler/src/traces/names.blood` have it, and the scripts write what they should and no more.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")

-- From the root of the repository.
local blood = string.gsub(fs.readFile("packages/compiler/src/traces/scripts.blood"), "\r", "")
local function code(name: string): string
	return assert(string.match(blood, `pub const {name}: str = r#"(.-)"#\n`), `scripts.blood has no {name}`)
end

local failed = 0
local function same(what: string, got: any, wanted: any)
	if got ~= wanted then
		failed += 1
		print(`{what}:\n  got    {got}\n  wanted {wanted}`)
	end
end

-- ---- The stand-ins ----

local function signal()
	local heard = {}
	return {
		Connect = function(_, f)
			table.insert(heard, f)
		end,
		Wait = function()
			local thread = coroutine.running()
			table.insert(heard, function(...)
				table.remove(heard, table.find(heard, thread :: any))
				coroutine.resume(thread, ...)
			end)
			return coroutine.yield()
		end,
		fire = function(...)
			for _, f in table.clone(heard) do
				coroutine.wrap(f)(...)
			end
		end,
	}
end

-- An instance with `children` by name. `value` is what `require` gives of it.
local function instance(name: string, children: { any }?, value: any): any
	local self = { Name = name, attributes = {}, list = {}, value = value, ChildAdded = signal() }
	local methods = {}
	function methods:GetChildren()
		return table.clone(self.list)
	end
	function methods:FindFirstChild(wanted)
		for _, child in self.list do
			if child.Name == wanted then
				return child
			end
		end
		return nil
	end
	methods.WaitForChild = methods.FindFirstChild
	function methods:GetAttribute(key)
		return self.attributes[key]
	end
	function methods:SetAttribute(key, given)
		self.attributes[key] = given
	end
	function methods:Clone()
		local copies = {}
		for _, child in self.list do
			table.insert(copies, child:Clone())
		end
		return instance(self.Name, copies, self.value)
	end
	local made = setmetatable(self, {
		__index = function(_, key)
			return methods[key] or methods.FindFirstChild(self, key)
		end,
		__newindex = function(_, key, given)
			assert(key == "Parent", key)
			rawset(self, "up", given)
			table.insert(given.list, self)
			given.ChildAdded.fire(self)
		end,
	})
	for _, child in children or {} do
		rawset(child, "up", made)
		table.insert(self.list, child)
	end
	return made
end

-- One side of a game, with the players in it. What it warns of is heard as in Roblox.
local function side(is_studio: boolean, players: { string })
	local s = { said = {}, reads = 0, error = signal(), message = signal(), loaded = signal(), is_client = false, is_loaded = true }
	local names = {}
	for _, name in players do
		table.insert(names, instance(name))
	end
	s.storage = instance("ReplicatedStorage")
	local services: { [string]: any } = {
		Players = instance("Players", names),
		ReplicatedStorage = s.storage,
		ScriptContext = { Error = s.error },
		LogService = { MessageOut = s.message },
		RunService = {
			IsStudio = function()
				return is_studio
			end,
			IsRunning = function()
				return true
			end,
			IsClient = function()
				return s.is_client
			end,
		},
	}
	local env = {
		game = {
			GetService = function(_, name)
				return assert(services[name], name)
			end,
			IsLoaded = function()
				return s.is_loaded
			end,
			Loaded = s.loaded,
		},
		task = {
			spawn = function(f, ...)
				coroutine.wrap(f)(...)
			end,
		},
		Enum = { MessageType = { MessageWarning = "warning", MessageOutput = "output" } },
		Instance = {
			new = function(class)
				return instance(class)
			end,
		},
		warn = function(text)
			table.insert(s.said, text)
			s.message.fire(text, "warning")
		end,
	}
	function env.require(module)
		if module.Name ~= "back" then
			s.reads += 1
			return if type(module.value) == "function" then module.value() else module.value
		end
		return luau.load(code("BACK"), { debugName = "back", environment = env })()
	end
	function s.run(name: string, here: any)
		env.script = { Parent = here }
		luau.load(code(name), { debugName = name, environment = env })()
	end
	s.env = env
	return s
end

-- As `packages/compiler/src/traces/folder.blood` writes them.
local LINES = {
	instance("1", nil, {
		{ "ServerScriptService.server.shop", "src/server/shop.ts", 1, 1, "3,1 38,22 60,-23" },
		{ "ServerScriptService.server.shop.spec", "src/server/shop.spec.ts", 1, 1, ",7 99,-7" },
		{ "ReplicatedStorage.My Things.a", "src/a.ts", 1, 1, ",5 99,-5" },
		{ "StarterPlayer.StarterPlayerScripts.TS.main", "src/client/main.client.ts", 1, 1, ",2 99,-2" },
		{ "StarterGui.menu.open", "src/gui/open.client.ts", 1, 1, ",8 99,-8" },
		{ "StarterPlayer.StarterCharacterScripts.run", "src/run.client.ts", 1, 1, ",4 99,-4" },
		{ "StarterPack.sword.swing", "src/swing.client.ts", 1, 1, ",6 99,-6" },
		{ "ServerScriptService.twice" },
		{ "ServerScriptService.packed", "src/packed.ts", 1, 1, "2,1 ,2 3,-1 ,-2 2,12 ,-12" },
		{ "ServerScriptService.long", "src/long.ts", 2, 2, " 3,4 9,-6" },
		{ "ServerScriptService.torn", "src/torn.ts", 1, 2, "2,1" },
	}),
	instance("2", nil, { { "ServerScriptService.long", "src/long.ts", 1, 2, "2,1 ,1" } }),
}

local function traces()
	local copies = {}
	for _, module in LINES do
		table.insert(copies, module:Clone())
	end
	return instance("traces", { instance("lines", copies), instance("back"), instance("client"), instance("server") })
end

-- ---- Texts ----

-- What the server warns of after `message`, without the mark, or nothing.
local function led(message: string, trace: string?): string
	local s = side(false, { "Ann_1" })
	s.run("SERVER", traces())
	s.error.fire(message, trace or "", nil)
	assert(#s.said <= 1, "an error is written once")
	return if s.said[1] then (string.gsub(s.said[1], "^In TypeScript: ", "")) else "nothing"
end

local PAIRS = {
	{ "ServerScriptService.server.shop:41: attempt to index nil with 'price'", "src/server/shop.ts:23: attempt to index nil with 'price'" },
	{ "Script 'ServerScriptService.server.shop', Line 41 - function buy", "src/server/shop.ts:23 - function buy" },
	{ "'ServerScriptService.server.shop', Line 41", "'src/server/shop.ts:23" },
	{ "ServerScriptService.server.shop, line 5 - function buy", "src/server/shop.ts:1 - function buy" },
	{ "\tServerScriptService.server.shop.spec:41 function buy", "\tsrc/server/shop.spec.ts:7 function buy" },
	{ "ReplicatedStorage.My Things.a:9: ServerScriptService.server.shop:44: no", "src/a.ts:5: src/server/shop.ts:23: no" },
	{ "12:01:33.345  ServerScriptService.server.shop:41: no: 3  -  Server - shop:41 \n", "12:01:33.345  src/server/shop.ts:23: no: 3  -  Server - shop.ts:23 \n" },
	-- As `docs/testing/studio/results` has the errors that pcall caught.
	{ 'TRIAL error false ServerScriptService.server.shop:41: on purpose {"why":"ServerScriptService.server.shop:3: on purpose"}', 'TRIAL error false src/server/shop.ts:23: on purpose {"why":"src/server/shop.ts:1: on purpose"}' },
	{ "Players.Ann_1.PlayerScripts.TS.main:9: no", "src/client/main.client.ts:2: no" },
	{ "Players.Ann_1.PlayerGui.menu.open:9: no", "src/gui/open.client.ts:8: no" },
	{ "Players.Ann_1.Backpack.sword.swing:9: no", "src/swing.client.ts:6: no" },
	{ "Workspace.Ann_1.run:9: no", "src/run.client.ts:4: no" },
	{ "Workspace.Ann_1.sword.swing:9: no", "src/swing.client.ts:6: no" },
	{ "ServerScriptService.long:2: ServerScriptService.long:3: ServerScriptService.long:14:", "src/long.ts:1: src/long.ts:2: src/long.ts:6:" },
}
for _, pair in PAIRS do
	same(pair[1], led(pair[1]), pair[2])
end

-- Which line of `packed` is which, as the test of `Lines.packed` has it.
for number, line in { 0, 1, 3, 3, 3, 2, 0, 0, 12 } do
	same(`line {number}`, led(`ServerScriptService.packed:{number}: no`), if line == 0 then "nothing" else `src/packed.ts:{line}: no`)
end

local UNKNOWN = {
	"", "Stack Begin", "12:01:33", "price: 41", "Workspace.shop:41: no", "MyServerScriptService.server.shop:41",
	"ServerScriptService.server.shop:1: before any line", "ServerScriptService.server.shop:101: behind the last line",
	"ServerScriptService.server.shop: no line", "ServerScriptService.server.shop.other:41: no",
	"ServerScriptService.server.shop:99999999999999999999999", "é:1 ServerScriptService.é:2", "ServerScriptService.twice:1: which?",
	"ServerScriptService.torn:3: a part has not come", "Workspace.Map.run:9: a model, and no player",
}
for _, text in UNKNOWN do
	same(text, led(text), "nothing")
end

same(
	"a trace",
	led("ServerScriptService.server.shop:41: no", "Script 'ServerScriptService.server.shop', Line 41 - function buy\nScript 'ServerScriptService.other', Line 12\n"),
	"src/server/shop.ts:23: no\nStack Begin\nsrc/server/shop.ts:23 - function buy\nScript 'ServerScriptService.other', Line 12\nStack End"
)

-- ---- The scripts ----

local PROMISE = "Unhandled Promise rejection:\n\n-- Promise.Error(ExecutionError) --\n\nThe Promise threw an error after it was created.\n\nServerScriptService.server.shop:41: no\n\nServerScriptService.server.shop:41 function buy\n"
do
	local s = side(false, {})
	s.run("SERVER", traces())
	same("nothing is read before an error", s.reads, 0)
	s.message.fire("ServerScriptService.server.shop:41: printed", "output")
	s.message.fire("ServerScriptService.server.shop:41: a warning of the game's own", "warning")
	s.message.fire(PROMISE, "output")
	same("only a Promise that fails is heard", s.reads, 0)
	s.message.fire(PROMISE, "warning")
	s.message.fire(PROMISE, "warning")
	same("each is read once", s.reads, 2)
	same("our own warning is not heard", #s.said, 2)
	same("a Promise", s.said[1], "In TypeScript: " .. string.gsub(PROMISE, "ServerScriptService.server.shop:41", "src/server/shop.ts:23"))
	same("a live game keeps the lines from its players", #s.storage.list, 0)
end

do
	local s = side(true, { "Ann_1" })
	s.run("SERVER", traces())
	local folder = s.storage.BloodmoonTraces
	same("in Studio the client gets a copy", folder and #folder.list, 3)

	-- The modules come to the client one after the other.
	local c = side(true, { "Ann_1" })
	local last = table.remove(folder.lines.list) :: any
	c.run("CLIENT", folder)
	c.error.fire("Players.Ann_1.PlayerScripts.TS.main:9: no", "", nil)
	same("the client waits for all lines", #c.said, 0)
	last.Parent = folder.lines
	same("the client", c.said[1], "In TypeScript: src/client/main.client.ts:2: no")
end

do
	local s = side(false, {})
	local always, count = string.gsub(blood, "local ALWAYS = false\n", "local ALWAYS = true\n")
	same("the line that --traces all changes", count, 1)
	local before = blood
	blood = always
	s.run("SERVER", traces())
	blood = before
	same("with --traces all, players get it", #s.storage.list, 1)
end

do
	local s = side(false, {})
	local here = traces()
	table.insert(here.lines.list, instance("3", nil, function()
		error("this module does not load")
	end))
	s.run("SERVER", here)
	s.error.fire("ServerScriptService.server.shop:41: no", "", nil)
	s.error.fire("ServerScriptService.server.shop:41: no", "", nil)
	same("lines that cannot be read raise nothing", #s.said, 0)
end

-- A side whose game has a runtime library that knows of one value, and the scripts that are told where it is.
local function with_runtime(): (any, string)
	local s = side(false, {})
	instance("include", {
		instance("RuntimeLib", nil, {
			thrownBefore = function(message, calls)
				return if message == "no" and string.find(calls, "^ServerScriptService.server.shop, line 5")
					then "ServerScriptService.server.shop:41 function buy\n"
					else nil
			end,
		}),
	}).Parent = s.storage
	local told, count = string.gsub(blood, "local RUNTIME = {}\n", 'local RUNTIME = { "ReplicatedStorage", "include", "RuntimeLib" }\n')
	same("each side is told where the runtime library is", count, 2)
	return s, told
end

local AT_BUY = "ServerScriptService.server.shop, line 5 - function buy\n"
local FIRST = "In TypeScript: no\nStack Begin\nsrc/server/shop.ts:23 function buy\nStack End"

do
	-- Where the runtime library knows that a value was thrown first, that stands for the trace.
	local s, told = with_runtime()
	-- The server waits for nothing.
	s.is_loaded = false
	local before = blood
	blood = told
	s.run("SERVER", traces())
	blood = before
	s.error.fire("no", AT_BUY, nil)
	same("the first place", s.said[1], FIRST)
	s.error.fire("another", AT_BUY, nil)
	same("another error keeps its trace", s.said[2], "In TypeScript: another\nStack Begin\nsrc/server/shop.ts:1 - function buy\nStack End")
end

do
	-- A client requires the runtime library only once the game has loaded.
	local s, told = with_runtime()
	s.is_client, s.is_loaded = true, false
	local before = blood
	blood = told
	s.run("CLIENT", traces())
	blood = before
	s.error.fire("no", AT_BUY, nil)
	same("before the game has loaded", s.said[1], "In TypeScript: no\nStack Begin\nsrc/server/shop.ts:1 - function buy\nStack End")
	s.is_loaded = true
	s.loaded.fire()
	s.error.fire("no", AT_BUY, nil)
	same("once it has", s.said[2], FIRST)
end

if failed > 0 then
	print(`{failed} wrong`)
	process.exit(1)
end
print("The Luau of --traces does what it should.")
