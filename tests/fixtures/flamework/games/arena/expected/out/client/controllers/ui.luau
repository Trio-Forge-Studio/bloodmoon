-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local Controller = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Controller
local _network = TS.import(script, script.Parent.Parent, "network")
local Events = _network.Events
local Functions = _network.Functions
local name_of = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "signal").name_of
local UiController
do
	UiController = setmetatable({}, {
		__tostring = function()
			return "UiController"
		end,
	})
	UiController.__index = UiController
	function UiController.new(...)
		local self = setmetatable({}, UiController)
		return self:constructor(...) or self
	end
	function UiController:constructor()
		self.items = {}
	end
	function UiController:onStart()
		Events.ui.notify:connect(function(text, kind)
			return print(kind, text)
		end)
		Events.inventory.changed:connect(function(items)
			self.items = items
			return self.items
		end)
		Events.loaded:connect(function(_param)
			local coins = _param.coins
			local _binding = _param.settings
			local music = _binding.music
			return print(coins, music)
		end)
		Events.ready()
		Events.inventory.equip:fire(1)
		Functions.buy:invoke("sword", 1):andThen(function(ok)
			return print(ok)
		end):catch(warn)
		Functions.shop.prices():andThen(function(p)
			-- ▼ ReadonlyMap.size ▼
			local _size = 0
			for _ in p do
				_size += 1
			end
			-- ▲ ReadonlyMap.size ▲
			return print(_size)
		end)
		print(name_of(self, "client/controllers/ui@UiController"), name_of(self.items, "@rbxts/compiler-types:types/Array@Array"))
	end
	function UiController:onRender()
	end
	do
		-- (Flamework) UiController metadata
		Reflect.defineMetadata(UiController, "identifier", "client/controllers/ui@UiController")
		Reflect.defineMetadata(UiController, "flamework:implements", { "$:flamework@OnStart", "$:flamework@OnRender" })
	end
end
-- (Flamework) UiController decorators
Reflect.decorate(UiController, "$:flamework@Controller", Controller, { {} })
return {
	UiController = UiController,
}
