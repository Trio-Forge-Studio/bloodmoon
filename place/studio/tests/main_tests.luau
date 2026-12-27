-- The plugin as Studio starts it, `main.server.luau` with `studio.luau` and the window, on Lune's instances and services made
-- by hand. That the calls are right is what `luau-lsp` says with Roblox's types; this shows that the parts fit together.
local check = require("./check")
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local packets = require("./packets")
local roblox = require("@lune/roblox")
local serde = require("@lune/serde")
local task = require("@lune/task")

local same, has = check.same, check.has
local here = string.match(debug.info(1, "s"), "^(.*)[/\\]") or "."
here = string.gsub(here, '^%[string "', "")

-- An event of Roblox.
local function event(): any
	local handlers = {}
	return {
		Connect = function(_, handler)
			table.insert(handlers, handler)
		end,
		fire = function(...)
			for _, handler in handlers do
				task.spawn(handler, ...)
			end
		end,
	}
end

-- Gives Lune's instances what a class of Roblox does.
local events: { [any]: { [string]: any } } = {}
local function add_event(class: string, name: string)
	roblox.implementProperty(class, name, function(instance)
		events[instance] = events[instance] or {}
		events[instance][name] = events[instance][name] or event()
		return events[instance][name]
	end)
end
add_event("GuiButton", "Activated")
add_event("ChangeHistoryService", "OnUndo")
-- Lune takes a method only once, and each test has its own.
local methods: { [string]: any } = {}
local function add_method(class: string, name: string, f: (...any) -> ...any)
	local key = `{class}:{name}`
	if not methods[key] then
		roblox.implementMethod(class, name, function(...)
			return methods[key](...)
		end)
	end
	methods[key] = f
end

-- Starts the plugin in the place `game`, and answers what it drew and what it asks for.
local function start(game: any, is_edit: boolean, reply: (address: string) -> any): any
	local seen: any = { asked = {}, sent = {}, widgets = 0, steps = 0, themes = event(), warned = {} }
	add_method("RunService", "IsEdit", function()
		return is_edit
	end)
	add_method("HttpService", "RequestAsync", function(_, options)
		seen.asked[options.Url] = true
		local body = reply(options.Url)
		if not body then
			error("HttpError: ConnectFail")
		end
		return { Success = true, StatusCode = 200, StatusMessage = "OK", Body = body }
	end)
	add_method("HttpService", "JSONDecode", function(_, text)
		return serde.decode("json", text)
	end)
	add_method("HttpService", "JSONEncode", function(_, value)
		return serde.encode("json", value)
	end)
	add_method("HttpService", "CreateWebStreamClient", function(_, _, options)
		seen.address = options.Url
		local client: any = { Opened = event(), MessageReceived = event(), Closed = event(), Error = event() }
		function client:Send(text)
			table.insert(seen.sent, serde.decode("json", text))
		end
		function client:Close()
			client.Closed.fire()
		end
		task.delay(0.01, function()
			client.Opened.fire(101, "")
		end)
		seen.client = client
		return client
	end)
	add_method("SerializationService", "DeserializeInstancesAsync", function(_, bytes)
		return roblox.deserializeModel(buffer.tostring(bytes))
	end)
	add_method("ScriptEditorService", "GetScriptDocuments", function()
		return {}
	end)
	add_method("ScriptEditorService", "FindScriptDocument", function()
		return nil
	end)
	add_method("ChangeHistoryService", "TryBeginRecording", function()
		return "id"
	end)
	add_method("ChangeHistoryService", "FinishRecording", function()
		seen.steps += 1
	end)

	game.PlaceId = 0
	local widget = roblox.Instance.new("Folder")
	seen.page = widget
	local frame: any = setmetatable({ GetPropertyChangedSignal = event }, { __index = { Enabled = false } })
	local button = { Click = event(), SetActive = function() end }
	local env: any = {
		game = game,
		Instance = roblox.Instance, Enum = roblox.Enum, UDim2 = roblox.UDim2, UDim = roblox.UDim, Content = roblox.Content,
		task = task,
		warn = function(text)
			table.insert(seen.warned, text)
		end,
		DockWidgetPluginGuiInfo = { new = function() end },
		settings = function()
			return { Studio = { ThemeChanged = seen.themes, Theme = {
				GetColor = function(_, name)
					assert(name, "Studio has no such color")
					return roblox.Color3.new(1, 1, 1)
				end,
			} } }
		end,
		script = { Parent = { GetAttribute = function()
			return "1"
		end } },
		plugin = {
			CreateToolbar = function()
				return { CreateButton = function()
					return button
				end }
			end,
			CreateDockWidgetPluginGuiAsync = function()
				seen.widgets += 1
				return frame
			end,
			Unloading = event(),
			GetSetting = function() end,
			SetSetting = function() end,
		},
	}
	seen.plugin, seen.widget, seen.button = env.plugin, frame, button
	local loaded: { [string]: any } = {}
	local function load(name: string): any
		return luau.load(fs.readFile(`{here}/../luau/{name}.luau`), { debugName = name, environment = env, injectGlobals = true })()
	end
	env.require = function(path: string)
		local name = string.match(path, "^%./(.*)$") :: string
		loaded[name] = loaded[name] or load(name)
		return loaded[name]
	end
	-- The window draws into Lune's folder, since a widget is only made by Studio.
	local make = env.require("./window").make
	loaded.window = { make = function(_, color)
		return make(widget, color)
	end }
	task.spawn(load, "main.server")
	return seen
end

-- Waits until `f` says yes, for a slow machine too.
local function await(what: string, f: () -> any)
	for _ = 1, 1000 do
		if f() then
			return
		end
		task.wait(0.01)
	end
	error(`never came: {what}`, 2)
end

local function texts(seen: any): { string }
	local list = {}
	local page = seen.page:FindFirstChildOfClass("ScrollingFrame")
	for _, row in if page then page:GetChildren() else {} do
		if row:IsA("TextLabel") or row:IsA("TextButton") then
			table.insert(list, row.Text)
		end
	end
	return list
end

local function press(seen: any, text: string)
	for _, row in seen.page:FindFirstChildOfClass("ScrollingFrame"):GetChildren() do
		if row:IsA("TextButton") and row.Text == text then
			row.Activated.fire()
			return
		end
	end
	error(`no button {text}`)
end

local tests = {}

tests["it starts, asks, applies and stops"] = function()
	local game = roblox.Instance.new("DataModel")
	local tree = packets.pack(4, packets.tree({ class = "DataModel", name = "game", { class = "ReplicatedStorage",
		{ class = "ModuleScript", name = "m", code = "1" }, { class = "Part", name = "p", values = { Transparency = 0.5 } } } }))
	local seen = start(game, true, function(address)
		if address == "http://localhost:34873/bloodmoon" then
			return serde.encode("json", { protocol = 1, version = "1", session = "s", project = "mine" })
		end
		return if address == "http://localhost:34873/bloodmoon/tree" then tree else nil
	end)
	await("the question", function()
		return texts(seen)[1] == "Connect to mine?"
	end)
	same(texts(seen), { "Connect to mine?", "This adds 2 instances, changes 0 and removes 0.", "Yes", "No" })
	same(seen.widget.Enabled, true)
	press(seen, "Yes")
	await("the answer", function()
		return #seen.sent > 0
	end)
	same({ seen.sent[1].applied, #seen.sent[1].failed, seen.steps }, { 4, 0, 1 })
	same(seen.address, "ws://localhost:34873/bloodmoon/changes?session=s&after=4")
	same(check.lines(game:GetService("ReplicatedStorage")), "ModuleScript m: 1\nPart p")
	seen.client.MessageReceived.fire(packets.pack(5, { { id = "3", code = "2" } }))
	await("the change", function()
		return #seen.sent > 1
	end)
	same(game:GetService("ReplicatedStorage").m.Source, "2")
	await("the window", function()
		return texts(seen)[1] == "Connected"
	end)
	has(texts(seen)[3], "Last change at ")
	same(seen.warned, {})
	for _ = 1, 2 do
		game:GetService("ChangeHistoryService").OnUndo.fire("Bloodmoon")
	end
	same(#seen.warned, 1)
	has(seen.warned[1], "Bloodmoon: Undo took back")
	seen.themes.fire()
	seen.plugin.Unloading.fire()
end

tests["it does not even look in a playtest"] = function()
	local seen = start(roblox.Instance.new("DataModel"), false, function()
		return nil
	end)
	task.wait(0.05)
	same({ seen.widgets, next(seen.asked) }, { 0 })
end

return tests
