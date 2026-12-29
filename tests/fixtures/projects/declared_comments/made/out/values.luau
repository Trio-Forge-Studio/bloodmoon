-- Compiled with roblox-ts v3.0.0-dev-d850993
-- before a constant
local a = 1
-- before a type
-- before a function
local function c()
	-- inside
	return a
end
-- before a list
-- before a tuple
local e = { 1 }
return {
	c = c,
	a = a,
	d = a,
	e = e,
}
