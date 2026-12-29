-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local maths = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "maths")
-- Every function of `bloodmoon/maths`, for each type it takes.
local price = maths.roundTo(12.345, 0.01)
assert(price == 12.35)
local angle = maths.roundTo(-52, 15)
assert(angle == -45)
-- A door that opens at a steady speed.
local height = 0
for _ = 1, 10 do
	height = maths.moveTowards(height, 8, 12 * 0.1)
end
assert(height == 8)
-- A camera that follows a head, and a number on the screen that follows the real one.
local camera = CFrame.new(0, 10, 20)
local head = Vector3.new(0, 5, 0)
local coins = 0
local goal = CFrame.new(4, 10, 20)
local function step(dt)
	camera = maths.dampCFrame(camera, goal, 0.1, dt)
	local _exp = head
	head = maths.damp(_exp, goal.Position, 0.2, dt)
	coins = maths.damp(coins, 100, 0.5, dt)
end
for _ = 1, 60 do
	step(1 / 60)
end
assert((camera.Position - goal.Position).Magnitude < 0.01)
assert(math.abs(coins - 75) < 0.001)
local stick = maths.moveTowardsVector(Vector2.new(0, 0), Vector2.new(3, 4), 2.5)
assert((stick - Vector2.new(1.5, 2)).Magnitude < 0.001)
local _exp = head
local place = maths.moveTowardsVector(_exp, goal.Position, math.huge)
assert(place == goal.Position)
local cursor = maths.damp(stick, Vector2.zero, 0.05, math.huge)
assert(cursor == Vector2.zero)
local function chase(from, to)
	return maths.moveTowardsVector(from, to, 1).X
end
assert(chase(Vector3.new(0, 0, 0), Vector3.new(9, 0, 0)) == 1)
return nil
