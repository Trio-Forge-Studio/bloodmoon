-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Services: messages, purchases, input, tags, tweens and teleports. Three of its unions of numbers stand in another order than TypeScript's: `docs/flamework.md` says why at BrickColor.
local CollectionService = game:GetService("CollectionService")
local HttpService = game:GetService("HttpService")
local MarketplaceService = game:GetService("MarketplaceService")
local MessagingService = game:GetService("MessagingService")
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local TeleportService = game:GetService("TeleportService")
local TextService = game:GetService("TextService")
local UserInputService = game:GetService("UserInputService")
local ContextActionService = game:GetService("ContextActionService")
local SoundService = game:GetService("SoundService")
local Debris = game:GetService("Debris")
local PhysicsService = game:GetService("PhysicsService")
local TweenService = game:GetService("TweenService")
local Workspace = game:GetService("Workspace")
local Lighting = game:GetService("Lighting")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ServerStorage = game:GetService("ServerStorage")
local function send(p)
	local ok, err = pcall(function()
		return MessagingService:PublishAsync("topic", HttpService:JSONEncode(p))
	end)
	if not ok then
		warn(`failed: {err}`)
	end
	return ok
end
local function listen(cb)
	return MessagingService:SubscribeAsync("topic", function(m)
		local data = HttpService:JSONDecode(m.Data)
		cb(data)
		print(m.Sent)
	end)
end
MarketplaceService.ProcessReceipt = function(info)
	local player = Players:GetPlayerByUserId(info.PlayerId)
	if not player then
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end
	print(info.ProductId, info.CurrencySpent, player.Name)
	return Enum.ProductPurchaseDecision.PurchaseGranted
end
local size = TextService:GetTextSize("x", 12, Enum.Font.Gotham, Vector2.new(100, math.huge))
print(size.X * 2, size / 2, size * Vector2.new(1, 2))
ContextActionService:BindAction("jump", function(name, state, input)
	if state ~= Enum.UserInputState.Begin then
		return Enum.ContextActionResult.Pass
	end
	print(name, input.KeyCode.Name, (input.Position - input.Delta).Magnitude)
	return Enum.ContextActionResult.Sink
end, false, Enum.KeyCode.Space, Enum.UserInputType.Touch)
local conns = {}
local _arg0 = RunService.Heartbeat:Connect(function(dt)
	return print(dt)
end)
local _arg1 = RunService.Stepped:Connect(function(t, dt)
	return print(t + dt)
end)
-- ▼ Array.push ▼
table.insert(conns, _arg0)
table.insert(conns, _arg1)
-- ▲ Array.push ▲
for _, c in conns do
	c:Disconnect()
end
for _, tagged in CollectionService:GetTagged("Door") do
	if tagged:IsA("Model") and tagged.PrimaryPart then
		tagged:PivotTo(tagged.PrimaryPart.CFrame * CFrame.Angles(0, math.rad(90), 0))
	elseif tagged:IsA("BasePart") then
		Debris:AddItem(tagged, 3)
	end
end
local hit = Workspace:Raycast(Vector3.new(), Vector3.yAxis * -10, RaycastParams.new())
local _result = hit
if _result ~= nil then
	_result = _result.Instance:IsA("Terrain")
end
if _result then
	print(hit.Material == Enum.Material.Grass, hit.Position + hit.Normal)
end
local _exp = UserInputService:GetKeysPressed()
local _arg0_1 = function(k)
	return k.KeyCode.Value
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp)
for _k, _v in _exp do
	_newValue[_k] = _arg0_1(_v, _k - 1, _exp)
end
-- ▲ ReadonlyArray.map ▲
local _arg0_2 = function(a, b)
	return a + b
end
-- ▼ ReadonlyArray.reduce ▼
local _result_1 = 0
for _i = 1, #_newValue do
	_result_1 = _arg0_2(_result_1, _newValue[_i], _i - 1, _newValue)
end
-- ▲ ReadonlyArray.reduce ▲
print(_result_1)
local t = TweenService:Create(Lighting, TweenInfo.new(1, Enum.EasingStyle.Quad), {
	ClockTime = 12,
	Ambient = Color3.new(1, 1, 1),
})
t.Completed:Once(function(s)
	return print(s == Enum.PlaybackState.Completed)
end)
t:Play()
local o = Instance.new("TeleportOptions")
o.ShouldReserveServer = true
print(TeleportService:TeleportAsync(1, Players:GetPlayers(), o).PrivateServerId)
local _result_2 = ReplicatedStorage:FindFirstChild("A")
if _result_2 ~= nil then
	_result_2 = _result_2:FindFirstChildOfClass("Folder")
	if _result_2 ~= nil then
		_result_2 = #_result_2:GetChildren()
	end
end
local _condition = _result_2
if _condition == nil then
	_condition = 0
end
local _result_3 = ServerStorage:WaitForChild("B", 2)
if _result_3 ~= nil then
	_result_3 = _result_3.Name
end
print(_condition, _result_3)
print((SoundService:GetListener()) == Enum.ListenerType.Camera, #PhysicsService:GetRegisteredCollisionGroups())
return {
	send = send,
	listen = listen,
}
