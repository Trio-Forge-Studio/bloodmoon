-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Which of the two stays in the list, and says how it is called, hangs on where their files stand alone.
local function run(mine, theirs)
	for _, each in { mine, theirs } do
		each.onInit()
	end
	local some = if math.random() > 0.5 then theirs else mine
	some.onInit()
end
return {
	run = run,
}
