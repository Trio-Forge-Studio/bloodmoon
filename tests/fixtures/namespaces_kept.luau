-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What one block of a namespace keeps to itself has nothing to do with what another one exports
-- under the same name.
local own = {
	x = 1,
}
local other = {
	y = "a",
}
local point = {
	x = 2,
}
local first = point
local id = "b"
local n = 3
local two = 2
local one = 1
local flag = true
print(own.x, other.y, point.x, first.x, id, n, two, one, flag)
return nil
