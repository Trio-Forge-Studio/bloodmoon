-- Compiled with roblox-ts v3.0.0-dev-d850993
local Workspace = game:GetService("Workspace")
-- Moves the moon to a random place around the spawn.
local function moveMoon(moon)
	moon.Position = Vector3.new(math.random(-30, 30), math.random(6, 20), math.random(-30, 30))
end
-- Makes a glowing red ball and puts it in the world.
local function createMoon()
	local moon = Instance.new("Part")
	moon.Name = "Moon"
	moon.Shape = Enum.PartType.Ball
	moon.Size = Vector3.new(6, 6, 6)
	moon.Color = Color3.fromRGB(201, 43, 43)
	moon.Material = Enum.Material.Neon
	moon.Anchored = true
	moveMoon(moon)
	moon.Parent = Workspace
	return moon
end
return {
	moveMoon = moveMoon,
	createMoon = createMoon,
}
