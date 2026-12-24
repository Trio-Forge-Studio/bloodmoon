-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What every class of Roblox has: hundreds of sets of names, met with each other.
local shared = { "Name", "Parent", "ClassName" }
local function read(object, key)
	return object[key]
end
return {
	read = read,
	shared = shared,
}
