-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `undefined` in a text reads as Luau calls it.
local function label(n)
	return `x{n}y`
end
print(label())
print(label(1))
return nil
