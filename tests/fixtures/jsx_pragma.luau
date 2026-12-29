-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx make
-- @jsxFrag kit.All
local one = make(Box, {
	size = 1,
})
local many = (make(kit.All, nil, make(Box), "text"))
return {
	one = one,
	many = many,
}
