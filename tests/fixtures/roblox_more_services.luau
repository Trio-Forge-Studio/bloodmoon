-- Compiled with roblox-ts v3.0.0-dev-d850993
local ContextActionService = game:GetService("ContextActionService")
local GuiService = game:GetService("GuiService")
local SoundService = game:GetService("SoundService")
local MarketplaceService = game:GetService("MarketplaceService")
local TeleportService = game:GetService("TeleportService")
local TextService = game:GetService("TextService")
local Lighting = game:GetService("Lighting")
local PhysicsService = game:GetService("PhysicsService")
local MessagingService = game:GetService("MessagingService")
local Teams = game:GetService("Teams")
local TextChatService = game:GetService("TextChatService")
local StarterGui = game:GetService("StarterGui")
ContextActionService:BindAction("jump", function(name, state, input)
	if state ~= Enum.UserInputState.Begin then
		return Enum.ContextActionResult.Pass
	end
	print(name, input.KeyCode == Enum.KeyCode.Space)
	return Enum.ContextActionResult.Sink
end, true, Enum.KeyCode.Space, Enum.KeyCode.ButtonA)
local inset = GuiService:GetGuiInset()
print(inset.X, GuiService:IsTenFootInterface())
local sound = Instance.new("Sound", SoundService)
sound.SoundId = "rbxassetid://1"
sound.Ended:Connect(function(id)
	return print(string.sub(id, 1, 3))
end)
sound.PlayOnRemove = true
MarketplaceService.ProcessReceipt = function(info)
	local player = game:GetService("Players"):GetPlayerByUserId(info.PlayerId)
	if not player then
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end
	print(info.PurchaseId, info.CurrencySpent * 2)
	return Enum.ProductPurchaseDecision.PurchaseGranted
end
local ok, owns = pcall(function()
	return MarketplaceService:UserOwnsGamePassAsync(1, 2)
end)
if ok and owns then
	print("owns")
end
local product = MarketplaceService:GetProductInfo(5, Enum.InfoType.Product)
local _exp = product.Name
local _condition = product.PriceInRobux
if _condition == nil then
	_condition = 0
end
print(_exp, _condition)
local size = TextService:GetTextSize("hello", 14, Enum.Font.Arial, Vector2.new(100, math.huge))
print(size.X, size.Y)
Lighting.Ambient = Lighting.Ambient:Lerp(Color3.new(0, 0, 0), 0.5)
Lighting.ClockTime = (Lighting.ClockTime + 0.1) % 24
for _, group in PhysicsService:GetRegisteredCollisionGroups() do
	print(group)
end
MessagingService:SubscribeAsync("topic", function(message)
	return print(message.Data, message.Sent)
end)
for _, team in Teams:GetTeams() do
	print(team.TeamColor.Name, #team:GetPlayers())
end
TextChatService.OnIncomingMessage = function(message)
	local props = Instance.new("TextChatMessageProperties")
	if message.TextSource then
		props.PrefixText = `<b>{message.PrefixText}</b>`
	end
	return props
end
StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.Backpack, false)
StarterGui:SetCore("SendNotification", {
	Title = "a",
	Text = "b",
	Duration = 2,
})
TeleportService.LocalPlayerArrivedFromTeleport:Connect(function(gui, data)
	local _result = gui
	if _result ~= nil then
		_result = _result.Name
	end
	return print(_result, data)
end)
local options = Instance.new("TeleportOptions")
options.ShouldReserveServer = true
pcall(function()
	return TeleportService:TeleportAsync(1, game:GetService("Players"):GetPlayers(), options)
end)
local camera = game.Workspace.CurrentCamera
if camera then
	local at, visible = camera:WorldToViewportPoint(Vector3.zero)
	local ray = camera:ViewportPointToRay(at.X, at.Y, 0)
	print(visible, ray.Origin.X, ray.Direction.Unit)
	camera.FieldOfView = math.clamp(camera.FieldOfView, 30, 90)
	camera.CameraType = Enum.CameraType.Scriptable
end
local terrain = game.Workspace.Terrain
terrain:FillBall(Vector3.zero, 5, Enum.Material.Grass)
local materials, occupancy = terrain:ReadVoxels(Region3.new(Vector3.zero, Vector3.one), 4)
print(#materials, #occupancy)
local overlap = OverlapParams.new()
overlap.MaxParts = 5
print(#game.Workspace:GetPartBoundsInBox(CFrame.new(), Vector3.one, overlap))
local assembly = Instance.new("Part").AssemblyLinearVelocity.Magnitude
print(assembly)
local animator = Instance.new("Animator")
local track = animator:LoadAnimation(Instance.new("Animation"))
track:GetMarkerReachedSignal("hit"):Connect(function(value)
	return print(value)
end)
track:Play(0.1, 1, 2)
print(track.IsPlaying, track.Length - track.TimePosition)
local motor = Instance.new("Motor6D")
motor.C0 = motor.C0 * CFrame.fromOrientation(0, 1, 0)
motor.Part0 = Instance.new("Part")
local _result = motor.Part1
if _result ~= nil then
	_result = _result.Name
end
print(_result)
local script2 = script
print(script2.Enabled, script:GetFullName(), script:IsA("ModuleScript"))
return nil
