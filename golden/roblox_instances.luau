-- Compiled with roblox-ts v3.0.0-dev-d850993
local function build(parent)
	local part = Instance.new("Part")
	part.Name = "Block"
	part.Size = Vector3.new(1, 2, 3)
	part.CFrame = CFrame.new(0, 5, 0) * CFrame.Angles(0, math.rad(90), 0)
	part.Color = Color3.fromRGB(255, 0, 0)
	part.Material = Enum.Material.Neon
	part.Anchored = true
	part.Parent = parent
	local light = Instance.new("PointLight", part)
	light.Brightness = part.Size.X * 2
	return part
end
local function count(root)
	local parts = 0
	for _, child in root:GetChildren() do
		if child:IsA("BasePart") then
			parts += if child.Size.Magnitude > 1 then 1 else 0
		elseif child.ClassName == "Folder" then
			parts += count(child)
		end
	end
	return parts
end
local function open(gui)
	gui.Enabled = true
	gui.Frame.Title.Text = "Hello"
	gui.Frame.Close.Activated:Connect(function()
		gui.Enabled = false
	end)
	return gui.Frame:WaitForChild("Title")
end
return {
	build = build,
	count = count,
	open = open,
}
