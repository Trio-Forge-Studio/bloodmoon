-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local _quests = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "quests")
local DAILY_QUEST_COUNT = _quests.DAILY_QUEST_COUNT
local QUESTS = _quests.QUESTS
local _random = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "random")
local Rng = _random.Rng
local hashString = _random.hashString
local _time = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "time")
local dayIndex = _time.dayIndex
local weekIndex = _time.weekIndex
local WEEKLY_QUEST_COUNT = 1
local function questsOf(cadence)
	local list = {}
	for _, quest in QUESTS do
		if quest.cadence == cadence then
			table.insert(list, quest)
		end
	end
	TS.sort(list, function(a, b)
		return a.id < b.id
	end)
	return list
end
--[[
	Which repeatable quests a player gets in a period. Seeded by the period and the player, so
	that every server picks the same ones and players do not all have the same list.
]]
local function pick(cadence, period, userId, count)
	local rng = Rng.new(hashString(`{cadence}:{period}:{userId}`))
	local _exp = rng:sample(questsOf(cadence), count)
	local _arg0 = function(quest)
		return quest.id
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end
local function dailyQuests(userId, at)
	if at == nil then
		at = os.time()
	end
	return pick("daily", dayIndex(at), userId, DAILY_QUEST_COUNT)
end
local function weeklyQuests(userId, at)
	if at == nil then
		at = os.time()
	end
	return pick("weekly", weekIndex(at), userId, WEEKLY_QUEST_COUNT)
end
-- The period a quest started in, so that one from yesterday can be told from one of today.
local function periodOf(cadence, at)
	repeat
		if cadence == "daily" then
			return dayIndex(at)
		end
		if cadence == "weekly" then
			return weekIndex(at)
		end
		if cadence == "story" then
			return nil
		end
	until true
end
local function isExpired(cadence, startedAt, at)
	if at == nil then
		at = os.time()
	end
	local started = periodOf(cadence, startedAt)
	return started ~= nil and started ~= periodOf(cadence, at)
end
return {
	dailyQuests = dailyQuests,
	weeklyQuests = weeklyQuests,
	periodOf = periodOf,
	isExpired = isExpired,
}
