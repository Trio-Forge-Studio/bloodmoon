-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local DataStoreService = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "services").DataStoreService
local Logger = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "logger").Logger
local retry = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "promise").retry
-- Scores kept by user id.
local log = Logger.new("leaderboard")
local DataStoreScores
do
	DataStoreScores = setmetatable({}, {
		__tostring = function()
			return "DataStoreScores"
		end,
	})
	DataStoreScores.__index = DataStoreScores
	function DataStoreScores.new(...)
		local self = setmetatable({}, DataStoreScores)
		return self:constructor(...) or self
	end
	function DataStoreScores:constructor(store)
		self.store = store
		self.kind = "datastore"
	end
	function DataStoreScores:set(userId, value)
		return retry(function()
			return TS.Promise.new(function(resolve)
				self.store:SetAsync(tostring(userId), math.floor(value))
				resolve()
			end)
		end, 3)
	end
	function DataStoreScores:top(count)
		return TS.Promise.new(function(resolve)
			local pages = self.store:GetSortedAsync(false, math.clamp(count, 1, 100))
			local scores = {}
			for _, _binding in pages:GetCurrentPage() do
				local key = _binding.key
				local value = _binding.value
				local userId = tonumber(key)
				if userId ~= nil then
					table.insert(scores, {
						userId = userId,
						value = value,
					})
				end
			end
			resolve(scores)
		end)
	end
end
local MemoryScores
do
	MemoryScores = setmetatable({}, {
		__tostring = function()
			return "MemoryScores"
		end,
	})
	MemoryScores.__index = MemoryScores
	function MemoryScores.new(...)
		local self = setmetatable({}, MemoryScores)
		return self:constructor(...) or self
	end
	function MemoryScores:constructor()
		self.kind = "memory"
		self.values = {}
	end
	MemoryScores.set = TS.async(function(self, userId, value)
		self.values[userId] = value
	end)
	MemoryScores.top = TS.async(function(self, count)
		local scores = {}
		for userId, value in self.values do
			table.insert(scores, {
				userId = userId,
				value = value,
			})
		end
		TS.sort(scores, function(a, b)
			return a.value > b.value
		end)
		local taken = {}
		do
			local i = 0
			local _shouldIncrement = false
			while true do
				if _shouldIncrement then
					i += 1
				else
					_shouldIncrement = true
				end
				if not (i < math.min(count, #scores)) then
					break
				end
				table.insert(taken, scores[i + 1])
			end
		end
		return taken
	end)
end
-- The ordered data store `name`, or scores in memory when DataStores cannot be reached, as in Studio without API access.
local function openScoreStore(name)
	local success, store = pcall(function()
		return DataStoreService:GetOrderedDataStore(name)
	end)
	if success and store ~= nil then
		return DataStoreScores.new(store)
	end
	log:warn(`Ordered data store {name} unavailable, keeping scores in memory: {tostring(store)}`)
	return MemoryScores.new()
end
return {
	openScoreStore = openScoreStore,
}
