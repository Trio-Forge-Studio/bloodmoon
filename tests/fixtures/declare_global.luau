-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A module can add to the global names, and to global interfaces.
local pair = { globalLimit, globalLimit + 1 }
local owner = makeOwner(pair[1])
local kept = owner.own.kept + #owner.made[2]
local tools = GlobalTools.twice(kept)
local thing = GlobalThing.new(1).size
local function raise()
	globalLevel += 1
	-- What it declares itself hides the global name.
	local globalLimit = "own"
	return globalLimit
end
return {
	raise = raise,
	kept = kept,
	tools = tools,
	thing = thing,
}
