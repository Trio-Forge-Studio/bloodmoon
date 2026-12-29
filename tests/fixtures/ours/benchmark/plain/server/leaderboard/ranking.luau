-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
--[[
	Ranks scores highest first. Equal values share a rank and the next one skips ahead, as in
	sport: 1, 2, 2, 4.
]]
local function rank(scores, nameOf)
	local _array = {}
	local _length = #_array
	table.move(scores, 1, #scores, _length + 1, _array)
	TS.sort(_array, function(a, b)
		return if a.value ~= b.value then a.value > b.value else a.userId < b.userId
	end)
	local sorted = _array
	local entries = {}
	local previous
	local currentRank = 0
	local _arg0 = function(score, index)
		if score.value ~= previous then
			currentRank = index + 1
		end
		previous = score.value
		table.insert(entries, {
			userId = score.userId,
			name = nameOf(score.userId),
			value = score.value,
			rank = currentRank,
		})
	end
	for _k, _v in sorted do
		_arg0(_v, _k - 1, sorted)
	end
	return entries
end
-- Joins stored scores with live ones; for a player in both, the higher value wins.
local function merge(stored, live)
	local best = {}
	local _array = {}
	local _length = #_array
	local _storedLength = #stored
	table.move(stored, 1, _storedLength, _length + 1, _array)
	_length += _storedLength
	table.move(live, 1, #live, _length + 1, _array)
	for _, _binding in _array do
		local userId = _binding.userId
		local value = _binding.value
		local held = best[userId]
		if held == nil or value > held then
			best[userId] = value
		end
	end
	local merged = {}
	for userId, value in best do
		table.insert(merged, {
			userId = userId,
			value = value,
		})
	end
	return merged
end
local function top(list, count)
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
			if not (i < math.min(count, #list)) then
				break
			end
			table.insert(taken, list[i + 1])
		end
	end
	return taken
end
return {
	rank = rank,
	merge = merge,
	top = top,
}
