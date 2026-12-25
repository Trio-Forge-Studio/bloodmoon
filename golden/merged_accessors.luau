-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A type can have a getter in one declaration and its setter in another, as `@rbxts/types` has
-- what only plugins may write.
local function change(part, later, wide)
	part.Shape = "ball"
	part.Size += 1
	later.Name = `{later.Name}!`
	wide.Shape = part.Shape
	wide.Depth = wide.Size
	local Shape = part.Shape
	local Size = part.Size
	return `{Shape} {Size} {part.Id}`
end
local function mapped(part, picked)
	part.Shape = "block"
	picked.Size = 2
end
return {
	change = change,
	mapped = mapped,
}
