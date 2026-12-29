-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local LEVEL_REWARDS = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "levels").LEVEL_REWARDS
-- Everything earned by going from `from` to `to`: levels above `from`, up to and including `to`.
local function rewardsBetween(from, to)
	local coins = 0
	local gems = 0
	local unlocks = {}
	local levels = {}
	for level, reward in LEVEL_REWARDS do
		if level > from and level <= to then
			table.insert(levels, { level, reward })
		end
	end
	TS.sort(levels, function(a, b)
		return a[1] < b[1]
	end)
	for _, _binding in levels do
		local reward = _binding[2]
		local _condition = reward.coins
		if _condition == nil then
			_condition = 0
		end
		coins += _condition
		local _condition_1 = reward.gems
		if _condition_1 == nil then
			_condition_1 = 0
		end
		gems += _condition_1
		if reward.unlocks ~= nil then
			table.insert(unlocks, reward.unlocks)
		end
	end
	return {
		coins = coins,
		gems = gems,
		unlocks = unlocks,
	}
end
local function nextReward(level)
	local best
	for at, reward in LEVEL_REWARDS do
		if at > level and (best == nil or at < best[1]) then
			best = { at, reward }
		end
	end
	return best
end
return {
	rewardsBetween = rewardsBetween,
	nextReward = nextReward,
}
