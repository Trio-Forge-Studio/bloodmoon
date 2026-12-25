-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The examples with parts of Roblox of the website's page "How TypeScript becomes Luau".
local function buildTower(height)
	local part = Instance.new("Part")
	part.Size = Vector3.new(4, height, 4)
	part.Position = part.Position + Vector3.new(0, height / 2, 0)
	part.Parent = game:GetService("Workspace")
	return part
end
local function onTouch(part)
	part.Touched:Connect(function(hit)
		print(`{hit.Name} touched it`)
	end)
end
local function healthOf(player)
	local _humanoid = player.Character
	if _humanoid ~= nil then
		_humanoid = _humanoid:FindFirstChildOfClass("Humanoid")
	end
	local humanoid = _humanoid
	local _result = humanoid
	if _result ~= nil then
		_result = _result.Health
	end
	local _condition = _result
	if _condition == nil then
		_condition = 0
	end
	return _condition
end
local function describe(value)
	if type(value) == "number" then
		return `a number, {value}`
	end
	return "something else"
end
return {
	buildTower = buildTower,
	onTouch = onTouch,
	healthOf = healthOf,
	describe = describe,
}
