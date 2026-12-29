-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The texts of a tagged template: JavaScript gives the function the same list each time.
local previous
local function same(texts)
	local is = previous == texts
	previous = texts
	return is
end
local draw = function()
	return same({ "HP" })
end
print("first:", draw())
print("again:", draw())
return nil
