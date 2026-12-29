-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local _moon = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "moon")
local createMoon = _moon.createMoon
local moveMoon = _moon.moveMoon
local Players = game:GetService("Players")
-- Gives a player a score. Roblox shows what is in a folder named "leaderstats".
local function addScore(player)
	local leaderstats = Instance.new("Folder")
	leaderstats.Name = "leaderstats"
	local moons = Instance.new("IntValue")
	moons.Name = "Moons"
	moons.Parent = leaderstats
	leaderstats.Parent = player
end
local moon = createMoon()
local click = Instance.new("ClickDetector")
click.MaxActivationDistance = 100
click.Parent = moon
click.MouseClick:Connect(function(player)
	local _moons = player:FindFirstChild("leaderstats")
	if _moons ~= nil then
		_moons = _moons:FindFirstChild("Moons")
	end
	local moons = _moons
	local _result = moons
	if _result ~= nil then
		_result = _result:IsA("IntValue")
	end
	if _result then
		moons.Value += 1
		moveMoon(moon)
	end
end)
Players.PlayerAdded:Connect(addScore)
for _, player in Players:GetPlayers() do
	addScore(player)
end
