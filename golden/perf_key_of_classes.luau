-- Compiled with roblox-ts v3.0.0-dev-d850993
local shared = { "Name", "Parent", "ClassName" }
local function read(object, key)
	return object[key]
end
return {
	read = read,
	shared = shared,
}
