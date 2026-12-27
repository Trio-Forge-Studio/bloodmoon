-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A type that comes to one long union many times over.
local wide = { "a", "123" }
print(wide)
-- The keys of a mapped type whose `as` only leaves some out are known for the names it keeps.
local function read(kept, key)
	return kept[key]
end
return {
	read = read,
}
