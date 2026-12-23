-- Compiled with roblox-ts v3.0.0
-- A name's place is where it is first declared, functions before the rest.
local a = 1
local changes = 2
local Shape = 5
local function late()
	return a
end
local last = 3
local _binding = {
	x = 1,
}
local inner = _binding.x
return {
	late = late,
	a = a,
	again = a,
	ambient = ambient,
	Shape = Shape,
	last = last,
	inner = inner,
}
