--!nocheck
-- lune run startup.luau PROJECT server|client
--
-- Loads a built project the way Roblox would, from its Rojo project file, with simple stand-ins
-- for the engine, and runs the scripts of one side: the server's Scripts, or the server's then a client's
-- LocalScripts. It answers, on its last line, a JSON object: whether everything loaded and
-- started without an error, and the errors otherwise. It is not a game engine: signals never
-- fire, there are no players on the server, and unknown methods answer nothing.

local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")
local roblox = require("@lune/roblox")
local serde = require("@lune/serde")
local lunetask = require("@lune/task")

local projectDir = process.args[1]
local realm = process.args[2] or "server"
-- A client runs after the server, in the same DataModel, as if the server had replicated what
-- it made (Flamework's remotes, for one); each side has its own modules, as in Roblox.
local IS_SERVER = true
local SETTLE_SECONDS = tonumber(process.args[3]) or 1.5

local errors = {}
local notes = {}
local modulesLoaded = 0
local scriptsRun = 0

local function record(where, problem)
	if #errors < 50 then
		table.insert(errors, `{where}: {tostring(problem)}`)
	end
end

local function note(text)
	if #notes < 50 then
		table.insert(notes, text)
	end
end

local db = roblox.getReflectionDatabase()

---------------------------------------------------------------------------------------------------
-- Threads: every function the game gives to the scheduler runs under xpcall, so that an error in
-- a spawned thread counts.

local function guarded(where, fn)
	return function(...)
		local ok, problem = xpcall(fn, function(e)
			return debug.traceback(tostring(e), 2)
		end, ...)
		if not ok then
			record(where, problem)
		end
	end
end

local task = {}
function task.spawn(fn, ...)
	if type(fn) == "thread" then
		return lunetask.spawn(fn, ...)
	end
	return lunetask.spawn(guarded("task.spawn", fn), ...)
end
function task.defer(fn, ...)
	if type(fn) == "thread" then
		return lunetask.defer(fn, ...)
	end
	return lunetask.defer(guarded("task.defer", fn), ...)
end
function task.delay(seconds, fn, ...)
	if type(fn) == "thread" then
		return lunetask.delay(seconds, fn, ...)
	end
	return lunetask.delay(seconds, guarded("task.delay", fn), ...)
end
task.wait = lunetask.wait
task.cancel = lunetask.cancel
function task.synchronize() end
function task.desynchronize() end

---------------------------------------------------------------------------------------------------
-- Signals.

local SignalMeta = {}
SignalMeta.__index = SignalMeta
SignalMeta.__type = "RBXScriptSignal"
local ConnectionMeta = {}
ConnectionMeta.__index = ConnectionMeta
local kinds = setmetatable({}, { __mode = "k" })

local function newSignal(name)
	local signal = setmetatable({ name = name, listeners = {} }, SignalMeta)
	kinds[signal] = "RBXScriptSignal"
	return signal
end

function SignalMeta:Connect(fn)
	local connection = setmetatable({ Connected = true, signal = self }, ConnectionMeta)
	kinds[connection] = "RBXScriptConnection"
	self.listeners[connection] = fn
	return connection
end
SignalMeta.ConnectParallel = SignalMeta.Connect
function SignalMeta:Once(fn)
	local connection
	connection = self:Connect(function(...)
		connection:Disconnect()
		fn(...)
	end)
	return connection
end
function SignalMeta:Wait()
	-- Nothing fires these on its own: a thread that waits for one stays asleep.
	return coroutine.yield()
end
function SignalMeta:Fire(...)
	for connection, fn in self.listeners do
		if connection.Connected then
			task.spawn(fn, ...)
		end
	end
end
function ConnectionMeta:Disconnect()
	self.Connected = false
	self.signal.listeners[self] = nil
end

---------------------------------------------------------------------------------------------------
-- Instances.

local Instance = {}
local InstanceMeta = {}
local instances = setmetatable({}, { __mode = "k" })
local tagged = {}
local tagAdded = {}
local tagRemoved = {}

local function isA(className, wanted)
	if wanted == "Instance" then
		return true
	end
	local name = className
	while name do
		if name == wanted then
			return true
		end
		local class = db:GetClass(name)
		name = class and class.Superclass or nil
	end
	return false
end

local function hasProperty(className, key)
	local name = className
	while name do
		local class = db:GetClass(name)
		if not class then
			return false
		end
		if class.Properties[key] then
			return true
		end
		name = class.Superclass
	end
	return false
end

local function defaultOf(className, key)
	local name = className
	while name do
		local class = db:GetClass(name)
		if not class then
			return nil
		end
		local value = class.DefaultProperties[key]
		if value ~= nil then
			return value
		end
		name = class.Superclass
	end
	return nil
end

-- Methods whose stand-ins must answer something other than nothing.
local LISTS = {
	GetPlayers = true,
	GetChildren = true,
	GetDescendants = true,
	GetTagged = true,
	GetTags = true,
	GetTouchingParts = true,
	GetPartsInPart = true,
	GetPartBoundsInBox = true,
	GetPartBoundsInRadius = true,
	GetConnectedParts = true,
	GetJoints = true,
	GetPlayingAnimationTracks = true,
	GetKeysPressed = true,
	GetMouseButtonsPressed = true,
	GetGamepadConnected = false,
	GetBoundActions = true,
	GetWaypoints = true,
	GetTextChannels = true,
}

local function memberStub(owner, key)
	-- Unknown to the stand-ins: an event or a method. It can be connected to and called.
	local stub = newSignal(key)
	return setmetatable(stub, {
		__index = SignalMeta,
		__call = function(_, selfArg, ...)
			if LISTS[key] then
				return {}
			end
			if key:sub(1, 2) == "Is" or key:sub(1, 3) == "Has" or key:sub(1, 3) == "Can" then
				return false
			end
			return nil
		end,
		__type = "RBXScriptSignal",
	})
end

local function rawChildren(self)
	return rawget(self, "__children")
end

local methods = {}

function Instance.new(className, parent)
	local self = setmetatable({ __props = {}, __children = {}, __class = className, __members = {}, __attributes = {}, __tags = {} }, InstanceMeta)
	instances[self] = true
	self.__props.Name = className
	if parent ~= nil then
		self.Parent = parent
	end
	return self
end

InstanceMeta.__index = function(self, key)
	if key == "ClassName" then
		return rawget(self, "__class")
	end
	local props = rawget(self, "__props")
	local value = props[key]
	if value ~= nil then
		return value
	end
	local method = methods[key]
	if method then
		return method
	end
	for _, child in rawChildren(self) do
		if child.__props.Name == key then
			return child
		end
	end
	local className = rawget(self, "__class")
	if hasProperty(className, key) then
		return defaultOf(className, key)
	end
	local members = rawget(self, "__members")
	if members[key] == nil then
		members[key] = memberStub(self, key)
	end
	return members[key]
end

InstanceMeta.__newindex = function(self, key, value)
	local props = rawget(self, "__props")
	if key == "Parent" then
		local old = props.Parent
		if old == value then
			return
		end
		if old then
			local list = rawChildren(old)
			local at = table.find(list, self)
			if at then
				table.remove(list, at)
			end
			old.ChildRemoved:Fire(self)
		end
		props.Parent = value
		if value then
			table.insert(rawChildren(value), self)
			value.ChildAdded:Fire(self)
			local ancestor = value
			while ancestor do
				ancestor.DescendantAdded:Fire(self)
				ancestor = ancestor.Parent
			end
		end
		return
	end
	props[key] = value
	local members = rawget(self, "__members")
	local changed = members["__changed_" .. key]
	if changed then
		changed:Fire()
	end
end

InstanceMeta.__tostring = function(self)
	return self.Name
end

function methods:GetService(name)
	for _, child in rawChildren(self) do
		if child.__class == name then
			return child
		end
	end
	local service = Instance.new(name)
	service.Name = name
	service.Parent = self
	return service
end
methods.FindService = methods.GetService

function methods:FindFirstChild(name, recursive)
	for _, child in rawChildren(self) do
		if child.__props.Name == name then
			return child
		end
	end
	if recursive then
		for _, child in rawChildren(self) do
			local found = child:FindFirstChild(name, true)
			if found then
				return found
			end
		end
	end
	return nil
end

function methods:WaitForChild(name, timeout)
	local found = self:FindFirstChild(name)
	if found then
		return found
	end
	if timeout ~= nil then
		return nil
	end
	-- What another side would have made: the server's remotes, seen from a client. Make a
	-- stand-in rather than wait forever.
	note(`WaitForChild("{name}") under {self:GetFullName()} made a stand-in`)
	local stand = Instance.new("Folder")
	stand.Name = name
	rawset(stand, "__standIn", true)
	stand.Parent = self
	return stand
end

function methods:FindFirstChildOfClass(className)
	for _, child in rawChildren(self) do
		if child.__class == className then
			return child
		end
	end
	return nil
end

function methods:FindFirstChildWhichIsA(className, recursive)
	for _, child in rawChildren(self) do
		if isA(child.__class, className) then
			return child
		end
	end
	if recursive then
		for _, child in rawChildren(self) do
			local found = child:FindFirstChildWhichIsA(className, true)
			if found then
				return found
			end
		end
	end
	return nil
end

function methods:FindFirstAncestor(name)
	local at = self.Parent
	while at do
		if at.Name == name then
			return at
		end
		at = at.Parent
	end
	return nil
end

function methods:FindFirstAncestorOfClass(className)
	local at = self.Parent
	while at do
		if at.__class == className then
			return at
		end
		at = at.Parent
	end
	return nil
end

function methods:FindFirstAncestorWhichIsA(className)
	local at = self.Parent
	while at do
		if isA(at.__class, className) then
			return at
		end
		at = at.Parent
	end
	return nil
end

function methods:GetChildren()
	return table.clone(rawChildren(self))
end

function methods:GetDescendants()
	local list = {}
	local function walk(node)
		for _, child in rawChildren(node) do
			table.insert(list, child)
			walk(child)
		end
	end
	walk(self)
	return list
end

function methods:IsA(className)
	return isA(self.__class, className)
end

function methods:IsDescendantOf(ancestor)
	local at = self.Parent
	while at do
		if at == ancestor then
			return true
		end
		at = at.Parent
	end
	return false
end

function methods:IsAncestorOf(descendant)
	return descendant:IsDescendantOf(self)
end

function methods:GetFullName()
	local parts = {}
	local at = self
	while at and at.__class ~= "DataModel" do
		table.insert(parts, 1, at.Name)
		at = at.Parent
	end
	return table.concat(parts, ".")
end

function methods:Destroy()
	self.Parent = nil
	for _, child in table.clone(rawChildren(self)) do
		child:Destroy()
	end
	self.Destroying:Fire()
end
methods.Remove = methods.Destroy

function methods:ClearAllChildren()
	for _, child in table.clone(rawChildren(self)) do
		child:Destroy()
	end
end

function methods:Clone()
	local copy = Instance.new(self.__class)
	for key, value in rawget(self, "__props") do
		if key ~= "Parent" then
			copy.__props[key] = value
		end
	end
	for key, value in rawget(self, "__attributes") do
		copy.__attributes[key] = value
	end
	rawset(copy, "__source", rawget(self, "__source"))
	rawset(copy, "__json", rawget(self, "__json"))
	for _, child in rawChildren(self) do
		child:Clone().Parent = copy
	end
	return copy
end

function methods:GetAttribute(name)
	return rawget(self, "__attributes")[name]
end

function methods:SetAttribute(name, value)
	rawget(self, "__attributes")[name] = value
	self.AttributeChanged:Fire(name)
	self:GetAttributeChangedSignal(name):Fire()
end

function methods:GetAttributes()
	return table.clone(rawget(self, "__attributes"))
end

function methods:GetAttributeChangedSignal(name)
	local members = rawget(self, "__members")
	local key = "__attribute_" .. name
	members[key] = members[key] or newSignal(key)
	return members[key]
end

function methods:GetPropertyChangedSignal(name)
	local members = rawget(self, "__members")
	local key = "__changed_" .. name
	members[key] = members[key] or newSignal(key)
	return members[key]
end

function methods:AddTag(tag)
	rawget(self, "__tags")[tag] = true
	tagged[tag] = tagged[tag] or {}
	tagged[tag][self] = true
	if tagAdded[tag] then
		tagAdded[tag]:Fire(self)
	end
end

function methods:RemoveTag(tag)
	rawget(self, "__tags")[tag] = nil
	if tagged[tag] then
		tagged[tag][self] = nil
	end
	if tagRemoved[tag] then
		tagRemoved[tag]:Fire(self)
	end
end

function methods:HasTag(tag)
	return rawget(self, "__tags")[tag] == true
end

function methods:GetTags()
	local list = {}
	for tag in rawget(self, "__tags") do
		table.insert(list, tag)
	end
	return list
end

---------------------------------------------------------------------------------------------------
-- The DataModel and its services.

local game = Instance.new("DataModel")
game.Name = "Game"

-- Fast flags, as React's SafeFlags reads them: each keeps the value it was defined with.
local fastFlags = {}
function game:DefineFastFlag(name, value)
	if fastFlags[name] == nil then
		fastFlags[name] = value
	end
end
game.DefineFastInt = game.DefineFastFlag
game.DefineFastString = game.DefineFastFlag
function game:GetFastFlag(name)
	return fastFlags[name]
end
game.GetFastInt = game.GetFastFlag
game.GetFastString = game.GetFastFlag
local Players, RunService, HttpService, CollectionService, Workspace

local function serviceSetup()
	Workspace = game:GetService("Workspace")
	rawget(game, "__props").Workspace = Workspace
	local camera = Instance.new("Camera")
	camera.Name = "Camera"
	camera.CFrame = roblox.CFrame.new()
	camera.ViewportSize = roblox.Vector2.new(1280, 720)
	camera.FieldOfView = 70
	camera.Parent = Workspace
	Workspace.CurrentCamera = camera
	Workspace.Gravity = 196.2
	function Workspace:GetServerTimeNow()
		return os.clock()
	end
	function Workspace:Raycast()
		return nil
	end
	function Workspace:GetPartBoundsInRadius()
		return {}
	end

	RunService = game:GetService("RunService")
	function RunService:IsServer()
		return IS_SERVER
	end
	function RunService:IsClient()
		return not IS_SERVER
	end
	function RunService:IsStudio()
		return false
	end
	function RunService:IsRunning()
		return true
	end
	function RunService:IsRunMode()
		return false
	end
	function RunService:IsEdit()
		return false
	end
	function RunService:BindToRenderStep() end
	function RunService:UnbindFromRenderStep() end

	Players = game:GetService("Players")
	Players.MaxPlayers = 8
	function Players:GetPlayers()
		local list = {}
		for _, child in rawChildren(self) do
			if child.__class == "Player" then
				table.insert(list, child)
			end
		end
		return list
	end
	function Players:GetPlayerFromCharacter()
		return nil
	end
	function Players:GetPlayerByUserId(id)
		for _, player in self:GetPlayers() do
			if player.UserId == id then
				return player
			end
		end
		return nil
	end

	HttpService = game:GetService("HttpService")
	local guid = 0
	function HttpService:GenerateGUID(braces)
		guid += 1
		local text = string.format("00000000-0000-4000-8000-%012d", guid)
		return if braces == false then text else "{" .. text .. "}"
	end
	function HttpService:JSONEncode(value)
		return serde.encode("json", value)
	end
	function HttpService:JSONDecode(text)
		return serde.decode("json", text)
	end

	CollectionService = game:GetService("CollectionService")
	function CollectionService:GetTagged(tag)
		local list = {}
		for instance in tagged[tag] or {} do
			table.insert(list, instance)
		end
		return list
	end
	function CollectionService:GetInstanceAddedSignal(tag)
		tagAdded[tag] = tagAdded[tag] or newSignal("added " .. tag)
		return tagAdded[tag]
	end
	function CollectionService:GetInstanceRemovedSignal(tag)
		tagRemoved[tag] = tagRemoved[tag] or newSignal("removed " .. tag)
		return tagRemoved[tag]
	end
	function CollectionService:AddTag(instance, tag)
		instance:AddTag(tag)
	end
	function CollectionService:RemoveTag(instance, tag)
		instance:RemoveTag(tag)
	end
	function CollectionService:HasTag(instance, tag)
		return instance:HasTag(tag)
	end

	local DataStoreService = game:GetService("DataStoreService")
	local function unavailable()
		error("DataStores are not available in this stand-in", 2)
	end
	DataStoreService.GetDataStore = unavailable
	DataStoreService.GetOrderedDataStore = unavailable
	DataStoreService.GetGlobalDataStore = unavailable

	local UserInputService = game:GetService("UserInputService")
	function UserInputService:GetLastInputType()
		return roblox.Enum.UserInputType.Keyboard
	end
	function UserInputService:IsKeyDown()
		return false
	end
	function UserInputService:GetMouseLocation()
		return roblox.Vector2.new(640, 360)
	end
	UserInputService.TouchEnabled = false
	UserInputService.KeyboardEnabled = true
	UserInputService.GamepadEnabled = false
	UserInputService.MouseEnabled = true

	local TweenService = game:GetService("TweenService")
	function TweenService:Create(instance)
		local tween = Instance.new("Tween")
		tween.Instance = instance
		return tween
	end
	function TweenService:GetValue(alpha)
		return alpha
	end

	local Debris = game:GetService("Debris")
	function Debris:AddItem() end

	local ReflectionService = game:GetService("ReflectionService")
	function ReflectionService:GetClasses()
		local classes = {}
		for _, name in db:GetClassNames() do
			table.insert(classes, { Name = name })
		end
		return classes
	end

	local PathfindingService = game:GetService("PathfindingService")
	function PathfindingService:CreatePath()
		return Instance.new("Path")
	end

	for _, name in
		{
			"ReplicatedStorage",
			"ReplicatedFirst",
			"ServerScriptService",
			"ServerStorage",
			"StarterPlayer",
			"StarterGui",
			"StarterPack",
			"Lighting",
			"SoundService",
			"TextChatService",
			"Teams",
			"ContextActionService",
			"MarketplaceService",
			"MessagingService",
			"MemoryStoreService",
			"GuiService",
			"PhysicsService",
			"LocalizationService",
			"Chat",
		}
	do
		game:GetService(name)
	end
	rawget(game, "__props").IsLoaded = nil
	game.Loaded = newSignal("Loaded")
end

function methods:IsLoaded()
	return true
end

serviceSetup()

---------------------------------------------------------------------------------------------------
-- The project: Rojo's rules for turning files into instances.

local function readJson(path)
	return serde.decode("json", fs.readFile(path))
end

local function strip(name, suffix)
	if name:sub(-#suffix) == suffix then
		return name:sub(1, -#suffix - 1)
	end
	return nil
end

local function scriptOf(path, name)
	for _, rule in
		{
			{ ".server.luau", "Script" },
			{ ".server.lua", "Script" },
			{ ".client.luau", "LocalScript" },
			{ ".client.lua", "LocalScript" },
			{ ".luau", "ModuleScript" },
			{ ".lua", "ModuleScript" },
		}
	do
		local base = strip(name, rule[1])
		if base then
			local instance = Instance.new(rule[2])
			instance.Name = base
			rawset(instance, "__source", path)
			return instance
		end
	end
	return nil
end

local buildPath

local function buildTree(node, name, base)
	local instance
	if node["$path"] then
		instance = buildPath(base .. "/" .. node["$path"], name)
		if instance and node["$className"] and instance.__class == "Folder" then
			rawset(instance, "__class", node["$className"])
		end
	end
	if not instance then
		instance = Instance.new(node["$className"] or "Folder")
	end
	instance.Name = name
	for key, child in node do
		if key:sub(1, 1) ~= "$" and type(child) == "table" then
			buildTree(child, key, base).Parent = instance
		end
	end
	return instance
end

function buildPath(path, name)
	local kind = fs.metadata(path)
	if not kind.exists then
		return nil
	end
	if kind.kind == "file" then
		local file = path:match("[^/]+$")
		local made = scriptOf(path, file)
		if made then
			return made
		end
		local jsonName = strip(file, ".json")
		if jsonName and not strip(file, ".meta.json") and not strip(file, ".project.json") and not strip(file, ".model.json") then
			local module = Instance.new("ModuleScript")
			module.Name = jsonName
			rawset(module, "__json", path)
			return module
		end
		local textName = strip(file, ".txt")
		if textName then
			local value = Instance.new("StringValue")
			value.Name = textName
			value.Value = fs.readFile(path)
			return value
		end
		return nil
	end
	if fs.isFile(path .. "/default.project.json") then
		local project = readJson(path .. "/default.project.json")
		-- Rojo names a nested project after its "name" field, not its folder.
		return buildTree(project.tree, project.name or name, path)
	end
	local instance
	for _, initName in { "init.server.luau", "init.server.lua", "init.client.luau", "init.client.lua", "init.luau", "init.lua" } do
		if fs.isFile(path .. "/" .. initName) then
			instance = scriptOf(path .. "/" .. initName, initName)
			break
		end
	end
	instance = instance or Instance.new("Folder")
	instance.Name = name
	for _, entry in fs.readDir(path) do
		if entry:sub(1, 5) ~= "init." and entry:sub(1, 1) ~= "." and entry ~= "default.project.json" then
			local child = buildPath(path .. "/" .. entry, entry)
			if child then
				if fs.isDir(path .. "/" .. entry) and not fs.isFile(path .. "/" .. entry .. "/default.project.json") then
					child.Name = entry
				end
				child.Parent = instance
			end
		end
	end
	return instance
end

local project = readJson(projectDir .. "/default.project.json")
for key, node in project.tree do
	if key:sub(1, 1) ~= "$" then
		local service = game:GetService(node["$className"] or key)
		local built = buildTree(node, key, projectDir)
		for _, child in built:GetChildren() do
			child.Parent = service
		end
	end
end

local starterPlayer = game:GetService("StarterPlayer")
for _, name in { "StarterPlayerScripts", "StarterCharacterScripts" } do
	if not starterPlayer:FindFirstChild(name) then
		local folder = Instance.new(name)
		folder.Name = name
		folder.Parent = starterPlayer
	end
end

---------------------------------------------------------------------------------------------------
-- Running code.

local shared = {}
local G = {}
local moduleCache = {}
local loadingModules = {}

local env
local function realTypeof(value)
	if instances[value] then
		return "Instance"
	end
	if kinds[value] then
		return kinds[value]
	end
	return typeof(value)
end

local RandomMeta = {}
RandomMeta.__index = RandomMeta
local Random = {}
function Random.new(seed)
	return setmetatable({ state = (seed or os.clock() * 1e6) % 2147483647 + 1 }, RandomMeta)
end
function RandomMeta:NextNumber(min, max)
	self.state = (self.state * 16807) % 2147483647
	local unit = self.state / 2147483647
	if min then
		return min + (max - min) * unit
	end
	return unit
end
function RandomMeta:NextInteger(min, max)
	return math.floor(self:NextNumber(min, max + 1))
end
function RandomMeta:Shuffle(list)
	for i = #list, 2, -1 do
		local j = self:NextInteger(1, i)
		list[i], list[j] = list[j], list[i]
	end
end
function RandomMeta:Clone()
	return setmetatable({ state = self.state }, RandomMeta)
end

local DateTime = {}
local DateTimeMeta = { __index = {} }
function DateTime.now()
	return setmetatable({ UnixTimestamp = os.time(), UnixTimestampMillis = os.time() * 1000 }, DateTimeMeta)
end
function DateTime.fromUnixTimestamp(t)
	return setmetatable({ UnixTimestamp = t, UnixTimestampMillis = t * 1000 }, DateTimeMeta)
end
function DateTimeMeta.__index:ToIsoDate()
	return os.date("!%Y-%m-%dT%H:%M:%SZ", self.UnixTimestamp)
end
function DateTimeMeta.__index:FormatUniversalTime(format)
	return format
end
function DateTimeMeta.__index:ToUniversalTime()
	return os.date("!*t", self.UnixTimestamp)
end

local function plainNew(className)
	return function(...)
		local args = table.pack(...)
		return setmetatable({ args = args }, {
			__index = function(_, key)
				return nil
			end,
		})
	end
end

local function loadModule(module)
	if moduleCache[module] ~= nil then
		return moduleCache[module]
	end
	local jsonPath = rawget(module, "__json")
	if jsonPath then
		local value = readJson(jsonPath)
		moduleCache[module] = value
		return value
	end
	local source = rawget(module, "__source")
	if not source then
		error(`require of {module:GetFullName()}, which has no source`, 3)
	end
	if loadingModules[module] then
		error(`circular require of {module:GetFullName()}`, 3)
	end
	loadingModules[module] = true
	local chunk = luau.load(fs.readFile(source), { debugName = module:GetFullName(), environment = env(module) })
	local results = table.pack(chunk())
	loadingModules[module] = nil
	if results.n ~= 1 then
		error(`Module code did not return exactly one value: {module:GetFullName()}`, 3)
	end
	modulesLoaded += 1
	moduleCache[module] = results[1]
	return results[1]
end

local function resolveRequire(from, path)
	-- Luau's require by string, as Roblox has it: "@self/x" from the script itself, "./x" from its
	-- parent, "../x" from the parent's parent.
	local at
	local rest
	if path:sub(1, 6) == "@self/" then
		at, rest = from, path:sub(7)
	elseif path:sub(1, 2) == "./" then
		at, rest = from.Parent, path:sub(3)
	elseif path:sub(1, 3) == "../" then
		at, rest = from.Parent and from.Parent.Parent, path:sub(4)
	else
		return nil
	end
	for part in rest:gmatch("[^/]+") do
		if at == nil then
			return nil
		end
		at = if part == ".." then at.Parent else at:FindFirstChild(part)
	end
	return at
end

local function requireFrom(script)
	return function(module)
		if type(module) == "string" then
			local found = resolveRequire(script, module)
			if not found then
				error(`require("{module}") from {script:GetFullName()} found nothing`, 2)
			end
			module = found
		end
		if not instances[module] then
			error("require expects a ModuleScript, got " .. realTypeof(module), 2)
		end
		if rawget(module, "__standIn") then
			error(`require of a stand-in that no file made: {module:GetFullName()}`, 2)
		end
		return loadModule(module)
	end
end

local GLOBALS = {
	game = game,
	workspace = Workspace,
	Workspace = Workspace,
	shared = shared,
	_G = G,
	typeof = realTypeof,
	task = task,
	wait = function(seconds)
		return lunetask.wait(seconds or 0.03), os.clock()
	end,
	delay = function(seconds, fn)
		task.delay(seconds, fn)
	end,
	spawn = function(fn)
		task.defer(fn)
	end,
	tick = os.clock,
	time = os.clock,
	elapsedTime = os.clock,
	warn = function(...)
		-- Warnings are part of a normal start, but keep them for the report.
		local parts = table.pack(...)
		for i = 1, parts.n do
			parts[i] = tostring(parts[i])
		end
		note("warn: " .. table.concat(parts, " "))
	end,
	print = function(...)
		local parts = table.pack(...)
		for i = 1, parts.n do
			parts[i] = tostring(parts[i])
		end
		note("print: " .. table.concat(parts, " "))
	end,
	Instance = {
		new = function(className, parent)
			return Instance.new(className, parent)
		end,
	},
	Random = Random,
	DateTime = DateTime,
	TweenInfo = { new = plainNew("TweenInfo") },
	RaycastParams = { new = plainNew("RaycastParams") },
	OverlapParams = { new = plainNew("OverlapParams") },
	PathWaypoint = { new = plainNew("PathWaypoint") },
	settings = function()
		return Instance.new("GlobalSettings")
	end,
	UserSettings = function()
		return Instance.new("UserSettings")
	end,
	version = function()
		return "0.0.0"
	end,
	gcinfo = function()
		return 0
	end,
	stats = function()
		return Instance.new("Stats")
	end,
}
for key, value in roblox do
	if type(key) == "string" and key:sub(1, 1):match("%u") and key ~= "Instance" then
		GLOBALS[key] = value
	end
end
GLOBALS.Enum = roblox.Enum
-- What Roblox adds to `debug`.
local robloxDebug = table.clone(debug)
robloxDebug.setmemorycategory = function() end
robloxDebug.resetmemorycategory = function() end
robloxDebug.profilebegin = function() end
robloxDebug.profileend = function() end
robloxDebug.dumpcodesize = function() end
GLOBALS.debug = robloxDebug

function env(script)
	-- Lune copies the keys of the table it is given and falls back to its own globals, so every
	-- stand-in has to be a key of its own.
	local e = table.clone(GLOBALS)
	e.script = script
	e.require = requireFrom(script)
	return e
end

local running = {}

-- Waits until every script ran to its end, or a minute passed (a script may wait for good), and
-- then a little more, for what they spawned.
local MAX_WAIT_SECONDS = 60
local function settle()
	local started = os.clock()
	while os.clock() - started < MAX_WAIT_SECONDS do
		local pending = false
		for _, entry in running do
			if not entry.done and coroutine.status(entry.thread) ~= "dead" then
				pending = true
				break
			end
		end
		if not pending then
			break
		end
		lunetask.wait(0.05)
	end
	lunetask.wait(SETTLE_SECONDS)
end

local function runScript(scriptInstance)
	scriptsRun += 1
	local entry = { name = scriptInstance:GetFullName(), done = false }
	table.insert(running, entry)
	entry.thread = task.spawn(function()
		local chunk = luau.load(fs.readFile(rawget(scriptInstance, "__source")), {
			debugName = scriptInstance:GetFullName(),
			environment = env(scriptInstance),
		})
		chunk()
		entry.done = true
	end)
end

local function scriptsUnder(root, className)
	local list = {}
	for _, instance in root:GetDescendants() do
		if instance.__class == className and rawget(instance, "__source") and not instance.Disabled then
			table.insert(list, instance)
		end
	end
	return list
end

for _, root in { game:GetService("ServerScriptService"), Workspace } do
	for _, scriptInstance in scriptsUnder(root, "Script") do
		runScript(scriptInstance)
	end
end

if realm == "client" then
	settle()
	for index, problem in errors do
		errors[index] = `server, before the client: {problem}`
	end
	for _, entry in running do
		entry.done = true
	end
	IS_SERVER = false
	table.clear(moduleCache)
	table.clear(G)
	modulesLoaded = 0
	scriptsRun = 0
	table.clear(notes)
	local player = Instance.new("Player")
	player.Name = "Tester"
	player.UserId = 1
	player.DisplayName = "Tester"
	local playerGui = Instance.new("PlayerGui")
	playerGui.Name = "PlayerGui"
	playerGui.Parent = player
	local playerScripts = Instance.new("PlayerScripts")
	playerScripts.Name = "PlayerScripts"
	playerScripts.Parent = player
	local backpack = Instance.new("Backpack")
	backpack.Name = "Backpack"
	backpack.Parent = player
	function player:GetMouse()
		return Instance.new("PlayerMouse")
	end
	player.Parent = Players
	Players.LocalPlayer = player
	for _, child in game:GetService("StarterPlayer").StarterPlayerScripts:GetChildren() do
		child:Clone().Parent = playerScripts
	end
	for _, root in { game:GetService("ReplicatedFirst"), playerScripts } do
		for _, scriptInstance in scriptsUnder(root, "LocalScript") do
			runScript(scriptInstance)
		end
	end
end

settle()

-- A script that is still waiting has not started the game: say where it waits.
for _, entry in running do
	if not entry.done and coroutine.status(entry.thread) ~= "dead" then
		table.insert(errors, `{entry.name} did not finish: {debug.traceback(entry.thread)}`)
	end
end

print(serde.encode("json", {
	realm = realm,
	ok = #errors == 0 and scriptsRun > 0,
	scripts = scriptsRun,
	modules = modulesLoaded,
	errors = errors,
	notes = notes,
}))
process.exit(0)
