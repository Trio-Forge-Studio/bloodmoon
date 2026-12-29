-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local maxBy = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "array").maxBy
local WEIGHTS = {
	kills = 10,
	damageDealt = 0.1,
	damageTaken = -0.02,
	deaths = -25,
	coinsEarned = 0.5,
}
-- One round's numbers per player.
local RoundScoreboard
do
	RoundScoreboard = setmetatable({}, {
		__tostring = function()
			return "RoundScoreboard"
		end,
	})
	RoundScoreboard.__index = RoundScoreboard
	function RoundScoreboard.new(...)
		local self = setmetatable({}, RoundScoreboard)
		return self:constructor(...) or self
	end
	function RoundScoreboard:constructor()
		self.rows = {}
	end
	function RoundScoreboard:score(row)
		local total = 0
		for stat, weight in pairs(WEIGHTS) do
			total += row[stat] * weight
		end
		return total
	end
	function RoundScoreboard:join(userId)
		self:rowOf(userId)
	end
	function RoundScoreboard:add(userId, stat, amount)
		if amount == nil then
			amount = 1
		end
		local row = self:rowOf(userId)
		row[stat] += amount
	end
	function RoundScoreboard:get(userId)
		return self.rows[userId]
	end
	function RoundScoreboard:snapshot()
		local list = {}
		for _, row in self.rows do
			local _object = table.clone(row)
			setmetatable(_object, nil)
			table.insert(list, _object)
		end
		TS.sort(list, function(a, b)
			return RoundScoreboard:score(a) > RoundScoreboard:score(b)
		end)
		return list
	end
	function RoundScoreboard:mvp()
		return maxBy(self:snapshot(), function(row)
			return RoundScoreboard:score(row)
		end)
	end
	function RoundScoreboard:reset()
		table.clear(self.rows)
	end
	function RoundScoreboard:rowOf(userId)
		local row = self.rows[userId]
		if not row then
			row = {
				userId = userId,
				kills = 0,
				damageDealt = 0,
				damageTaken = 0,
				deaths = 0,
				coinsEarned = 0,
			}
			self.rows[userId] = row
		end
		return row
	end
end
return {
	RoundScoreboard = RoundScoreboard,
}
