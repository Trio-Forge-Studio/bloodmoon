-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The defaults of a generator's parameters: JavaScript works them out at the call.
local rolls = 0
local function loot(id)
	return TS.generator(function()
		if id == nil then
			rolls += 1
			id = rolls
		end
		coroutine.yield(id)
	end)
end
local first = loot()
print("after the call:", rolls)
local second = loot()
print("the second, asked first:", second.next().value)
print("the first:", first.next().value)
return nil
