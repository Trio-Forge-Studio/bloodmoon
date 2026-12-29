-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local random = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "maths", "random")
-- The three functions that are there so far.
local deck = random.stream(1234, "deck")
local cards = { 1, 2, 3, 4, 5 }
random.shuffle(deck, cards)
assert(#cards == 5)
local function roll(dice, count)
	local sum = 0
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < count) then
				break
			end
			sum += random.integer(dice, 1, 6)
		end
	end
	return sum
end
local sum = roll(deck, 3)
assert(sum >= 3 and sum <= 18)
return nil
