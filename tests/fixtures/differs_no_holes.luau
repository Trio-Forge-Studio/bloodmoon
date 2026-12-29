-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A list of Luau ends where nothing follows. JavaScript also counts places that hold `undefined`.
local nothing = nil
local made = table.create(3)
local ending = { 1, 2, nothing }
print("made for three:", #made)
print("ending in nothing:", #ending)
made[1] = 5
print("filled:", #made, made[1])
print("filled as it is made:", #table.create(3, 0))
local short = { 1 }
short[6] = 3
print("written far behind the end:", #short, short[6])
local count = function(...)
	local rest = { ... }
	return #rest
end
print("given nothing last:", count(1, nothing))
return nil
