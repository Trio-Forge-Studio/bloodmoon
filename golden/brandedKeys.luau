-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Records whose keys are numbers or strings with a brand, as the entities of jecs are.
local place = 1
local health = 2
local all = {}
local some = {}
local names = {}
local key = "a"
all[place] = "place"
some[health] = "health"
names[key] = 3
local function show(which)
	print(all[which], some[which], names[key])
	local made = {
		[which] = { which },
	}
	local _result = made[which]
	if _result ~= nil then
		_result = #_result
	end
	print(_result)
end
show(place)
show(health)
return nil
