-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A function that a cast finds may be missing, for whoever wrote the cast.
local function read(goal)
	if type(goal) == "table" and goal.value then
		return goal.value()
	end
	return goal
end
local function run()
	local held = {
		value = function()
			return 4
		end,
	}
	if held.value then
		print("there")
	end
	print(read(3), read("a"))
	print(read(held))
end
return {
	run = run,
}
