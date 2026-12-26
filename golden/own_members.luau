-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Types that name a member, or type an index signature, by a member of their own.
local function read(other, loose)
	local key = "a"
	return other.a + other[key] + loose.a + loose.b
end
local made = {
	a = 1,
	b = 2,
}
return {
	read = read,
	made = made,
}
