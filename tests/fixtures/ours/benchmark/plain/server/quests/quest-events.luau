-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local RunService = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "services").RunService
local EventBus = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "signal").EventBus
-- What the rest of the server reports, by name.
--[[
	Collects game events per player and hands them over once a frame. A wave can kill dozens of
	enemies at once, and each quest update copies the player's data, so one batch is far cheaper.
]]
local QuestEventQueue
do
	QuestEventQueue = setmetatable({}, {
		__tostring = function()
			return "QuestEventQueue"
		end,
	})
	QuestEventQueue.__index = QuestEventQueue
	function QuestEventQueue.new(...)
		local self = setmetatable({}, QuestEventQueue)
		return self:constructor(...) or self
	end
	function QuestEventQueue:constructor(flush)
		self.flush = flush
		self.bus = EventBus.new()
		self.pending = {}
		self.bus:on("enemyDefeated", function(player, enemy)
			return self:push(player, {
				type = "defeat",
				enemy = enemy,
			})
		end)
		self.bus:on("itemCollected", function(player, item, amount)
			return self:push(player, {
				type = "collect",
				item = item,
				amount = amount,
			})
		end)
		self.bus:on("waveSurvived", function(player)
			return self:push(player, {
				type = "survive",
				waves = 1,
			})
		end)
		self.bus:on("coinsSpent", function(player, coins)
			return self:push(player, {
				type = "spend",
				coins = coins,
			})
		end)
		self.bus:on("itemEquipped", function(player, item)
			return self:push(player, {
				type = "equip",
				item = item,
			})
		end)
	end
	function QuestEventQueue:start()
		self.connection = RunService.Heartbeat:Connect(function()
			return self:drain()
		end)
	end
	function QuestEventQueue:forget(player)
		self.pending[player] = nil
	end
	function QuestEventQueue:drain()
		if next(self.pending) == nil then
			return nil
		end
		local batches = {}
		for _k, _v in self.pending do
			local entry = { _k, _v }
			table.insert(batches, entry)
		end
		table.clear(self.pending)
		for _, _binding in batches do
			local player = _binding[1]
			local events = _binding[2]
			self.flush(player, events)
		end
	end
	function QuestEventQueue:stop()
		local _result = self.connection
		if _result ~= nil then
			_result:Disconnect()
		end
		self.bus:clear()
	end
	function QuestEventQueue:push(player, event)
		local list = self.pending[player]
		if list then
			table.insert(list, event)
		else
			self.pending[player] = { event }
		end
	end
end
return {
	QuestEventQueue = QuestEventQueue,
}
