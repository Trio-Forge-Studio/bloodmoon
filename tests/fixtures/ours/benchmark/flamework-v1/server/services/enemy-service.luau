-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local Service = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Service
local _services = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "services")
local Players = _services.Players
local ServerStorage = _services.ServerStorage
local Workspace = _services.Workspace
local Signal = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "goodsignal", "src")
local Events = TS.import(script, game:GetService("ServerScriptService"), "TS", "network").Events
local GAME = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "game").GAME
local getEnemy = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "enemies").getEnemy
local _tags = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "tags")
local ENEMY_ID_ATTRIBUTE = _tags.ENEMY_ID_ATTRIBUTE
local Tags = _tags.Tags
local Logger = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "logger").Logger
local EnemyRecord = TS.import(script, game:GetService("ServerScriptService"), "TS", "enemies", "enemy-record").EnemyRecord
local createBrain = TS.import(script, game:GetService("ServerScriptService"), "TS", "enemies", "registry").createBrain
local _targeting = TS.import(script, game:GetService("ServerScriptService"), "TS", "enemies", "targeting")
local collectTargets = _targeting.collectTargets
local pointOnCircle = _targeting.pointOnCircle
local targetsNear = _targeting.targetsNear
local log = Logger.new("enemies")
-- How often clients hear where the enemies are, at most.
local BROADCAST_INTERVAL = 0.2
-- Simulates every enemy as data, moves their models when they have one, and reports what they do.
local EnemyService
do
	EnemyService = setmetatable({}, {
		__tostring = function()
			return "EnemyService"
		end,
	})
	EnemyService.__index = EnemyService
	function EnemyService.new(...)
		local self = setmetatable({}, EnemyService)
		return self:constructor(...) or self
	end
	function EnemyService:constructor()
		self.died = Signal.new()
		self.damaged = Signal.new()
		self.attacked = Signal.new()
		self.records = {}
		self.brains = {}
		self.nextId = 1
		self.sinceThink = 0
		self.sinceBroadcast = 0
		self.dirty = false
	end
	function EnemyService:onStart()
		local folder = Instance.new("Folder")
		folder.Name = "Enemies"
		folder.Parent = Workspace
		self.folder = folder
	end
	function EnemyService:onTick(dt)
		self.sinceThink += dt
		if self.sinceThink >= GAME.enemyUpdateRate then
			local step = self.sinceThink
			self.sinceThink = 0
			self:think(step)
		end
		self.sinceBroadcast += dt
		if self.dirty and self.sinceBroadcast >= BROADCAST_INTERVAL then
			self.sinceBroadcast = 0
			self.dirty = false
			Events.enemiesChanged:broadcast(self:alive())
		end
	end
	function EnemyService:spawn(kind, position, healthScale)
		if healthScale == nil then
			healthScale = 1
		end
		local definition = getEnemy(kind)
		if not definition then
			log:warn(`no enemy called {kind}`)
			return 0
		end
		-- ▼ ReadonlyMap.size ▼
		local _size = 0
		for _ in self.records do
			_size += 1
		end
		-- ▲ ReadonlyMap.size ▲
		if _size >= GAME.maxEnemiesAlive then
			return 0
		end
		local _original = self.nextId
		self.nextId += 1
		local id = _original
		local record = EnemyRecord.new(id, definition, position, healthScale)
		record.model = self:makeModel(record)
		self.records[id] = record
		self.brains[id] = createBrain(record)
		self.dirty = true
		return id
	end
	function EnemyService:damage(id, info, attacker)
		local record = self.records[id]
		if not record or not record:isAlive() then
			return false
		end
		if attacker then
			record.lastHitBy = attacker.UserId
		end
		local before = record.health
		local killed = record:hurt(info.amount)
		self.damaged:Fire(id, before - record.health, attacker)
		self.dirty = true
		if killed then
			self:kill(record, attacker)
		end
		return killed
	end
	function EnemyService:applyEffect(id, effect, source)
		local _result = self.records[id]
		if _result ~= nil then
			_result = _result.effects:apply(effect, source)
		end
		local _condition = _result
		if _condition == nil then
			_condition = false
		end
		return _condition
	end
	function EnemyService:positionOf(id)
		local _result = self.records[id]
		if _result ~= nil then
			_result = _result.position
		end
		return _result
	end
	function EnemyService:kindOf(id)
		local _result = self.records[id]
		if _result ~= nil then
			_result = _result.definition.id
		end
		return _result
	end
	function EnemyService:alive()
		local list = {}
		for _, record in self.records do
			table.insert(list, record:snapshot())
		end
		return list
	end
	function EnemyService:aliveCount()
		-- ▼ ReadonlyMap.size ▼
		local _size = 0
		for _ in self.records do
			_size += 1
		end
		-- ▲ ReadonlyMap.size ▲
		return _size
	end
	function EnemyService:candidates()
		local list = {}
		for id, record in self.records do
			table.insert(list, {
				id = id,
				position = record.position,
			})
		end
		return list
	end
	function EnemyService:nearest(position, radius)
		local found = {}
		for id, record in self.records do
			local distance = (record.position - position).Magnitude
			if distance <= radius then
				table.insert(found, {
					id = id,
					distance = distance,
				})
			end
		end
		TS.sort(found, function(a, b)
			return a.distance < b.distance
		end)
		local _arg0 = function(entry)
			return entry.id
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#found)
		for _k, _v in found do
			_newValue[_k] = _arg0(_v, _k - 1, found)
		end
		-- ▲ ReadonlyArray.map ▲
		return _newValue
	end
	function EnemyService:clear()
		for _, record in self.records do
			local _result = record.model
			if _result ~= nil then
				_result:Destroy()
			end
		end
		table.clear(self.records)
		table.clear(self.brains)
		self.dirty = true
	end
	function EnemyService:think(dt)
		local targets = collectTargets()
		local now = os.clock()
		local summons = {}
		local dead = {}
		for id, record in self.records do
			record.effects:update(dt)
			if not record:isAlive() then
				table.insert(dead, record)
				continue
			end
			local brain = self.brains[id]
			if not brain then
				continue
			end
			local _fn = brain.think
			local _object = {
				targets = targets,
				now = now,
				dt = dt,
			}
			local _left = "allies"
			-- ▼ ReadonlyMap.size ▼
			local _size = 0
			for _ in self.records do
				_size += 1
			end
			-- ▲ ReadonlyMap.size ▲
			_object[_left] = _size
			for _, intent in _fn(brain, _object) do
				local _exp = intent.type
				repeat
					if _exp == "move" then
						record:moveTo(intent.to)
						self.dirty = true
						break
					end
					if _exp == "attack" then
						local info = {
							amount = intent.damage,
							kind = intent.kind,
							critical = false,
							source = -id,
						}
						local hit = if intent.area ~= nil then targetsNear(record.position, intent.area + record.definition.attackRange, targets) else {}
						if #hit == 0 then
							self.attacked:Fire(intent.target, info, id)
						else
							for _1, target in hit do
								self.attacked:Fire(target.player, info, id)
							end
						end
						break
					end
					if _exp == "summon" then
						table.insert(summons, {
							kind = intent.kind,
							count = intent.count,
							around = record.position,
						})
						break
					end
					if _exp == "idle" then
						break
					end
				until true
			end
			local _result = record.model
			if _result ~= nil then
				_result:PivotTo(CFrame.lookAt(record.position, record.position + record.facing))
			end
		end
		for _, record in dead do
			local killer = if record.lastHitBy ~= nil then Players:GetPlayerByUserId(record.lastHitBy) else nil
			self:kill(record, killer)
		end
		for _, _binding in summons do
			local kind = _binding.kind
			local count = _binding.count
			local around = _binding.around
			do
				local i = 0
				local _shouldIncrement = false
				while true do
					if _shouldIncrement then
						i += 1
					else
						_shouldIncrement = true
					end
					if not (i < count) then
						break
					end
					self:spawn(kind, pointOnCircle(around, 8, (i / count) * math.pi * 2), 0.75)
				end
			end
		end
	end
	function EnemyService:kill(record, killer)
		if not (self.records[record.id] ~= nil) then
			return nil
		end
		self.records[record.id] = nil
		self.brains[record.id] = nil
		local _result = record.model
		if _result ~= nil then
			_result:Destroy()
		end
		self.dirty = true
		self.died:Fire(record.id, record.definition.id, killer)
	end
	function EnemyService:makeModel(record)
		local _template = ServerStorage:FindFirstChild("EnemyModels")
		if _template ~= nil then
			_template = _template:FindFirstChild(record.definition.modelName)
		end
		local template = _template
		local _result = template
		if _result ~= nil then
			_result = _result:IsA("Model")
		end
		if not _result then
			return nil
		end
		local model = template:Clone()
		model.Name = `{record.definition.name} {record.id}`
		model:SetAttribute(ENEMY_ID_ATTRIBUTE, record.id)
		model:AddTag(Tags.Enemy)
		model:PivotTo(CFrame.new(record.position))
		model.Parent = self.folder
		return model
	end
	do
		-- (Flamework) EnemyService metadata
		Reflect.defineMetadata(EnemyService, "identifier", "server/services/enemy-service@EnemyService")
		Reflect.defineMetadata(EnemyService, "flamework:implements", { "$:flamework@OnStart", "$:flamework@OnTick" })
	end
end
-- (Flamework) EnemyService decorators
Reflect.decorate(EnemyService, "$:flamework@Service", Service, {})
return {
	EnemyService = EnemyService,
}
