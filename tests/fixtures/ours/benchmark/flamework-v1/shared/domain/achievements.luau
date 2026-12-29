-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local ACHIEVEMENTS = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "achievements").ACHIEVEMENTS
-- Achievements the lifetime totals have reached that the player does not own yet.
local function newlyUnlocked(lifetime, owned)
	local _set = {}
	for _, _v in owned do
		_set[_v] = true
	end
	local have = _set
	local _arg0 = function(a)
		return not (have[a.id] ~= nil) and lifetime[a.stat] >= a.threshold
	end
	-- ▼ ReadonlyArray.filter ▼
	local _newValue = {}
	local _length = 0
	for _k, _v in ACHIEVEMENTS do
		if _arg0(_v, _k - 1, ACHIEVEMENTS) == true then
			_length += 1
			_newValue[_length] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	return _newValue
end
-- For each stat, the next achievement still to reach, or the last one when all are done.
local function nextAchievements(lifetime, owned)
	local _set = {}
	for _, _v in owned do
		_set[_v] = true
	end
	local have = _set
	local byStat = {}
	for _, achievement in ACHIEVEMENTS do
		local chosen = byStat[achievement.stat]
		local chosenDone = chosen ~= nil and have[chosen.id] ~= nil
		if chosen == nil or chosenDone then
			byStat[achievement.stat] = achievement
		end
	end
	local list = {}
	for stat, achievement in byStat do
		local value = lifetime[stat]
		table.insert(list, {
			achievement = achievement,
			value = value,
			fraction = math.clamp(value / achievement.threshold, 0, 1),
			unlocked = have[achievement.id] ~= nil,
		})
	end
	TS.sort(list, function(a, b)
		return a.fraction > b.fraction
	end)
	return list
end
local function gemsFor(achievements)
	local gems = 0
	for _, _binding in achievements do
		local amount = _binding.gems
		gems += amount
	end
	return gems
end
return {
	newlyUnlocked = newlyUnlocked,
	nextAchievements = nextAchievements,
	gemsFor = gemsFor,
}
