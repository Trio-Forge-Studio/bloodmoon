-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local Service = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Service
local Players = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "services").Players
local Signal = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "goodsignal", "src")
local Events = TS.import(script, game:GetService("ServerScriptService"), "TS", "network").Events
local GAME = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "game").GAME
local createDefaultData = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "domain", "data", "defaults").createDefaultData
local migrate = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "domain", "data", "migrations").migrate
local createBackend = TS.import(script, game:GetService("ServerScriptService"), "TS", "data", "profile-store").createBackend
local SessionCache = TS.import(script, game:GetService("ServerScriptService"), "TS", "data", "session").SessionCache
local Autosaver = TS.import(script, game:GetService("ServerScriptService"), "TS", "data", "autosave").Autosaver
local _time = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "time")
local isSameDay = _time.isSameDay
local DAY = _time.DAY
local Logger = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "logger").Logger
local retry = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "promise").retry
local log = Logger.new("data")
-- Checks for each setting a client may change, so that a bad value never reaches saved data.
local SETTING_CHECKS = {
	musicVolume = function(v)
		return type(v) == "number" and v >= 0 and v <= 1
	end,
	effectsVolume = function(v)
		return type(v) == "number" and v >= 0 and v <= 1
	end,
	cameraShake = function(v)
		return type(v) == "boolean"
	end,
	damageNumbers = function(v)
		return type(v) == "boolean"
	end,
	showTips = function(v)
		return type(v) == "boolean"
	end,
	keybinds = function(v)
		if not (type(v) == "table") then
			return false
		end
		for action, key in pairs(v) do
			if not (type(action) == "string") or not (type(key) == "string") then
				return false
			end
		end
		return true
	end,
}
-- Loads, keeps and saves every player's data, and tells each client what changed in theirs.
local DataService
do
	DataService = setmetatable({}, {
		__tostring = function()
			return "DataService"
		end,
	})
	DataService.__index = DataService
	function DataService.new(...)
		local self = setmetatable({}, DataService)
		return self:constructor(...) or self
	end
	function DataService:constructor()
		self.loaded = Signal.new()
		self.changed = Signal.new()
		self.sessions = SessionCache.new()
	end
	function DataService:onStart()
		self.backend = createBackend(`PlayerData_v{GAME.dataVersion}`, createDefaultData())
		log:info(`storing data with {self.backend.name}`)
		self.autosaver = Autosaver.new(self.sessions, GAME.autosaveSeconds)
		self.autosaver:start()
		Players.PlayerAdded:Connect(function(player)
			return self:load(player)
		end)
		Players.PlayerRemoving:Connect(function(player)
			return self:release(player)
		end)
		for _, player in Players:GetPlayers() do
			task.spawn(function()
				return self:load(player)
			end)
		end
		Events.ready:connect(function(player)
			local data = self:get(player)
			if data then
				Events.dataLoaded:fire(player, data)
			end
		end)
		Events.changeSetting:connect(function(player, key, value)
			return self:changeSetting(player, key, value)
		end)
		self.changed:Connect(function(player, data, previous)
			return self:replicate(player, data, previous)
		end)
	end
	function DataService:get(player)
		return self.sessions:get(player)
	end
	function DataService:players()
		return self.sessions:active()
	end
	function DataService:update(player, change)
		local previous = self.sessions:get(player)
		if not previous then
			return nil
		end
		local updated = change(previous)
		if updated == previous then
			return previous
		end
		self.sessions:set(player, updated)
		self.changed:Fire(player, updated, previous)
		return updated
	end
	DataService.load = TS.async(function(self, player)
		if not self.backend or not self.sessions:begin(player) then
			return nil
		end
		local backend = self.backend
		local _success, _left = pcall(function()
			local handle = TS.await(retry(function()
				return backend:open(player.UserId)
			end, 3, 1))
			local outcome = migrate(handle:read())
			if outcome.kind == "migrated" then
				log:info(`{player.Name}: data migrated from v{outcome.from}:`, table.concat(outcome.steps, "; "))
			end
			if outcome.kind == "reset" then
				log:warn(`{player.Name}: data reset, {outcome.reason}`)
			end
			local data = self:welcome(outcome.data)
			if not self.sessions:activate(player, handle, data) then
				handle:release()
				return true
			end
			handle:onLost(function()
				if player.Parent then
					player:Kick("Your data was opened on another server.")
				end
			end)
			self.loaded:Fire(player, data)
			Events.dataLoaded:fire(player, data)
		end)
		if not _success then
			local problem = _left
			log:error(`could not load {player.Name}:`, problem)
			local _self = self.sessions
			_self["end"](_self, player)
			if player.Parent then
				player:Kick("Your data could not be loaded. Please rejoin.")
			end
		elseif _left then
			return nil
		end
	end)
	function DataService:welcome(data, at)
		if at == nil then
			at = os.time()
		end
		if isSameDay(data.lastLogin, at) then
			local _object = table.clone(data)
			setmetatable(_object, nil)
			_object.lastLogin = at
			return _object
		end
		local consecutive = isSameDay(data.lastLogin + DAY, at)
		local _object = table.clone(data)
		setmetatable(_object, nil)
		_object.lastLogin = at
		_object.loginStreak = if consecutive then data.loginStreak + 1 else 1
		return _object
	end
	function DataService:release(player)
		local _self = self.sessions
		local data = _self["end"](_self, player)
		if data then
			log:debug(`released {player.Name} at level {data.progression.level}`)
		end
	end
	function DataService:changeSetting(player, key, value)
		local check = SETTING_CHECKS[key]
		if not check or not check(value) then
			return nil
		end
		self:update(player, function(data)
			local _object = table.clone(data)
			setmetatable(_object, nil)
			local _left = "settings"
			local _object_1 = table.clone(data.settings)
			setmetatable(_object_1, nil)
			_object_1[key] = value
			_object[_left] = _object_1
			return _object
		end)
	end
	function DataService:replicate(player, data, previous)
		if data.wallet ~= previous.wallet then
			Events.walletChanged:fire(player, data.wallet.coins, data.wallet.gems)
		end
		if data.inventory ~= previous.inventory or data.equipment ~= previous.equipment then
			Events.inventoryChanged:fire(player, {
				inventory = data.inventory,
				equipment = data.equipment,
			})
		end
		if data.quests ~= previous.quests or data.completedQuests ~= previous.completedQuests then
			Events.questsChanged:fire(player, {
				quests = data.quests,
				completedQuests = data.completedQuests,
			})
		end
		if data.progression ~= previous.progression then
			Events.levelChanged:fire(player, data.progression.level, data.progression.experience)
		end
	end
	do
		-- (Flamework) DataService metadata
		Reflect.defineMetadata(DataService, "identifier", "server/services/data-service@DataService")
		Reflect.defineMetadata(DataService, "flamework:implements", { "$:flamework@OnStart" })
	end
end
-- (Flamework) DataService decorators
Reflect.decorate(DataService, "$:flamework@Service", Service, {})
return {
	DataService = DataService,
}
