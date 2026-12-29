-- Compiled with roblox-ts v3.0.0-dev-d850993
local count = 0
local made = 0
local function bump()
	made += 1
	return made
end
local step = 2
local default = "counter"
return {
	bump = bump,
	count = count,
	step = step,
	default = default,
}
