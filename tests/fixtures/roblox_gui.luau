-- Compiled with roblox-ts v3.0.0-dev-d850993
local TweenService = game:GetService("TweenService")
local CollectionService = game:GetService("CollectionService")
local Debris = game:GetService("Debris")
local COLORS = {
	red = Color3.fromRGB(255, 0, 0),
	green = Color3.fromHex("#00ff00"),
	blue = Color3.fromHSV(0.6, 1, 1),
}
local function button(parent, text, color, order)
	if order == nil then
		order = 0
	end
	local b = Instance.new("TextButton")
	b.Size = UDim2.fromScale(1, 0.1)
	b.Position = UDim2.new(0, 0, 0, order * 40)
	b.BackgroundColor3 = COLORS[color]
	b.Text = text
	b.Font = Enum.Font.GothamBold
	b.TextSize = 14
	b.LayoutOrder = order
	b.AnchorPoint = Vector2.new(0.5, 0.5)
	b.AutomaticSize = Enum.AutomaticSize.X
	local corner = Instance.new("UICorner")
	corner.CornerRadius = UDim.new(0, 8)
	corner.Parent = b
	b.Parent = parent
	return b
end
local function fade(object, to, time)
	if time == nil then
		time = 0.3
	end
	local info = TweenInfo.new(time, Enum.EasingStyle.Quad, Enum.EasingDirection.Out, 0, false, 0)
	local goal = {
		BackgroundTransparency = to,
	}
	local tween = TweenService:Create(object, info, goal)
	tween.Completed:Once(function(state)
		if state == Enum.PlaybackState.Completed then
			object.Visible = to < 1
		end
	end)
	tween:Play()
	return tween
end
local gui = Instance.new("ScreenGui")
gui.ResetOnSpawn = false
local names = { "red", "green", "blue" }
local _arg0 = function(name, i)
	return button(gui, string.upper(name), name, i)
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#names)
for _k, _v in names do
	_newValue[_k] = _arg0(_v, _k - 1, names)
end
-- ▲ ReadonlyArray.map ▲
local buttons = _newValue
local _arg0_1 = function(b)
	b.MouseEnter:Connect(function()
		return fade(b, 0.5)
	end)
	b.MouseLeave:Connect(function()
		return fade(b, 0)
	end)
	b.Activated:Connect(function(input, clicks)
		print(input.KeyCode.Name, clicks)
		Debris:AddItem(b, 1)
	end)
end
for _k, _v in buttons do
	_arg0_1(_v, _k - 1, buttons)
end
for _, door in CollectionService:GetTagged("Door") do
	if not door:IsA("Model") or not door.PrimaryPart then
		continue
	end
	local prompt = door.PrimaryPart:FindFirstChildOfClass("ProximityPrompt") or Instance.new("ProximityPrompt", door.PrimaryPart)
	prompt.ActionText = "Open"
	prompt.Triggered:Connect(function(who)
		local open = door:GetAttribute("open")
		door:SetAttribute("open", not open)
		TweenService:Create(door.PrimaryPart, TweenInfo.new(1), {
			CFrame = door:GetPivot() * CFrame.Angles(0, math.rad(if open then -90 else 90), 0),
			Transparency = 0.2,
		}):Play()
		print(`{who.DisplayName} {if open then "closed" else "opened"} {door:GetFullName()}`)
	end)
end
return nil
