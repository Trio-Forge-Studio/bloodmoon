-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local _core = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out")
local Service = _core.Service
local Modding = _core.Modding
local Reflect = _core.Reflect
local Players = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "services").Players
local Rarity = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "types").Rarity
local Events = TS.import(script, game:GetService("ServerScriptService"), "TS", "network").Events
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
		self.data = {}
		self.listeners = {}
	end
	function DataService:onInit()
		Modding.onListenerAdded(function(l)
			local _exp = self.listeners
			_exp[l] = true
			return _exp
		end, "server/services/data@OnPlayerLoaded")
		Modding.onListenerRemoved(function(l)
			local _exp = self.listeners
			-- ▼ Set.delete ▼
			local _valueExisted = _exp[l] ~= nil
			_exp[l] = nil
			-- ▲ Set.delete ▲
			return _valueExisted
		end, "server/services/data@OnPlayerLoaded")
	end
	function DataService:onStart()
		Players.PlayerAdded:Connect(function(player)
			return self:load(player)
		end)
		for _, player in Players:GetPlayers() do
			task.spawn(function()
				return self:load(player)
			end)
		end
	end
	function DataService:load(player)
		local data = {
			coins = 10,
			items = { {
				id = "sword",
				amount = 1,
				rarity = Rarity.Rare,
			} },
			settings = {
				music = true,
				volume = 0.5,
			},
		}
		self.data[player] = data
		Events.loaded:fire(player, data)
		Events.inventory.changed(player, data.items)
		for l in self.listeners do
			l:onPlayerLoaded(player, data)
		end
	end
	function DataService:get(player)
		return self.data[player]
	end
	do
		-- (Flamework) DataService metadata
		Reflect.defineMetadata(DataService, "identifier", "server/services/data@DataService")
		Reflect.defineMetadata(DataService, "flamework:implements", { "$:flamework@OnInit", "$:flamework@OnStart" })
	end
end
-- (Flamework) DataService decorators
Reflect.decorate(DataService, "$:flamework@Service", Service, { {
	loadOrder = 0,
} })
return {
	DataService = DataService,
}
