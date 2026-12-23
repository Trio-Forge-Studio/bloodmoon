-- Compiled with roblox-ts v3.0.0-dev-d850993
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local function greet(player)
	print(player.Name, player.UserId + 1)
	local character = player.Character or (player.CharacterAdded:Wait())
	local humanoid = character:FindFirstChildOfClass("Humanoid")
	if humanoid then
		humanoid.Health = math.min(humanoid.Health + 10, humanoid.MaxHealth)
		humanoid.Died:Once(function()
			return print(`{player.Name} died`)
		end)
	end
end
for _, player in Players:GetPlayers() do
	greet(player)
end
local added = Players.PlayerAdded:Connect(greet)
Players.PlayerRemoving:Connect(function(player)
	print(player.DisplayName)
	if player == Players.LocalPlayer then
		added:Disconnect()
	end
end)
local elapsed = 0
RunService.Heartbeat:Connect(function(dt)
	elapsed += dt
end)
local function fade(part, goal)
	local info = TweenInfo.new(0.5, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)
	local tween = TweenService:Create(part, info, {
		Transparency = goal,
	})
	tween:Play()
	local state = tween.Completed:Wait()
	return state == Enum.PlaybackState.Completed
end
return {
	greet = greet,
	fade = fade,
}
