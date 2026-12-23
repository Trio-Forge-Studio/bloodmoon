-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local _core = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out")
local Reflect = _core.Reflect
local Flamework = _core.Flamework
local Service = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Service
local _network = TS.import(script, game:GetService("ServerScriptService"), "TS", "network")
local Events = _network.Events
local Functions = _network.Functions
local CombatService
do
	CombatService = setmetatable({}, {
		__tostring = function()
			return "CombatService"
		end,
	})
	CombatService.__index = CombatService
	function CombatService.new(...)
		local self = setmetatable({}, CombatService)
		return self:constructor(...) or self
	end
	function CombatService:constructor(dataService, components)
		self.dataService = dataService
		self.components = components
		self.time = 0
	end
	function CombatService:onStart()
		Events.combat.attack:connect(function(player, target, power)
			if power == nil then
				power = 5
			end
			local health = self.components:getComponent(target, "shared/components/health@Health")
			local _result = health
			if _result ~= nil then
				_result:damage(power)
			end
			if not health then
				Events.ui.notify:fire(player, `no {target.Name}`, "warn")
			end
		end)
		Events.combat.block:connect(function(player, on)
			return print(player, on)
		end)
		Functions.buy:setCallback(function(player, item, amount)
			local data = self.dataService:get(player)
			if not data or data.coins < amount then
				return false
			end
			data.coins -= amount
			return item ~= ""
		end)
		Functions.shop.prices:setCallback(function()
			return {
				sword = 5,
			}
		end)
		print(Flamework.resolveDependency("server/services/data@DataService") == self.dataService)
	end
	function CombatService:onTick(dt)
		self.time += dt
	end
	function CombatService:onPlayerLoaded(player, data)
		Events.ui.notify(player, `hi {data.coins}`, "info")
	end
	do
		-- (Flamework) CombatService metadata
		Reflect.defineMetadata(CombatService, "identifier", "server/services/combat@CombatService")
		Reflect.defineMetadata(CombatService, "flamework:parameters", { "server/services/data@DataService", "$c:components@Components" })
		Reflect.defineMetadata(CombatService, "flamework:implements", { "$:flamework@OnStart", "$:flamework@OnTick", "server/services/data@OnPlayerLoaded" })
	end
end
-- (Flamework) CombatService decorators
Reflect.decorate(CombatService, "$:flamework@Service", Service, {})
return {
	CombatService = CombatService,
}
