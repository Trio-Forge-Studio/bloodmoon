-- Paste into Studio's command bar (or a Script) and send back what it prints. It changes nothing in the place.
local function show(name, make)
	print(name, "=>", select(2, pcall(make)))
end

for _, seed in { 0, 1, 1234, -5, 2 ^ 40 + 7 } do
	local r = Random.new(seed)
	print("Random", seed, r:NextInteger(1, 100), r:NextInteger(-5, 2 ^ 40), string.format("%.17g", r:NextNumber()), string.format("%.17g", r:NextNumber(2, 3)))
	print("UnitVector", seed, Random.new(seed):NextUnitVector())
	local t = { 1, 2, 3, 4, 5, 6 }
	Random.new(seed):Shuffle(t)
	print("Shuffle", seed, table.concat(t, " "))
end

local third = 1 / 3
for name, value in {
	Vector2 = Vector2.new(third, -0),
	Vector3 = Vector3.new(third, -0, 1e10),
	UDim = UDim.new(third, 5),
	UDim2 = UDim2.new(third, 5, 0.5, -1),
	Color3 = Color3.new(third, 0, 1),
	CFrame = CFrame.Angles(0.1, 0.2, 0.3),
	Rect = Rect.new(third, 1, 2, 3),
	NumberRange = NumberRange.new(third, 1),
	NumberSequence = NumberSequence.new(third, 1),
	NumberSequenceKeypoint = NumberSequenceKeypoint.new(third, 1, 0.1),
	ColorSequence = ColorSequence.new(Color3.new(third, 0, 1)),
	ColorSequenceKeypoint = ColorSequenceKeypoint.new(third, Color3.new(third, 0, 1)),
	TweenInfo = TweenInfo.new(third),
} do
	print("tostring", name, "=>", tostring(value), "| type", type(value))
end
print("Offset", UDim2.fromOffset(0.5, 1.7), UDim2.fromOffset(-0.5, -1.7), UDim2.fromOffset(0, 1):Lerp(UDim2.fromOffset(1, 4), 0.5))
print("Unit", string.format("%.17g", Vector3.new(1, 2, 3).Unit.X), Vector3.zero.Unit, Vector2.zero.Unit)
print("Inverse", CFrame.Angles(0.1, 0.2, 0.3):Inverse())
print("Lerp", CFrame.new():Lerp(CFrame.Angles(0.1, 0.2, 0.3), third))
print("lookAt up", CFrame.lookAt(Vector3.zero, Vector3.yAxis))

show("missing member", function() return (Vector3.zero :: any).Foo end)
show("missing member 2", function() return (Vector2.zero :: any).Foo end)
show("missing constructor", function() return (Vector3 :: any).foo end)
show("set", function() (Vector2.zero :: any).X = 1 end)
show("set 3", function() (Vector3.zero :: any).X = 1 end)
show("add number", function() return (Vector2.zero :: any) + 1 end)
show("add number 3", function() return (Vector3.zero :: any) + 1 end)
show("less", function() return (Vector2.zero :: any) < Vector2.zero end)
show("bad hex", function() return Color3.fromHex("zz") end)
show("bad sequence", function() return NumberSequence.new({ NumberSequenceKeypoint.new(0.5, 1) }) end)
show("empty sequence", function() return NumberSequence.new({}) end)
show("bad range", function() return NumberRange.new(2, 1) end)
show("empty interval", function() return Random.new(1):NextInteger(2, 1) end)
show("defer nil", function() return (task.defer :: any)(nil) end)
show("cancel self", function() task.cancel(coroutine.running()) end)
show("connect nil", function() return (game.Changed :: any):Connect(nil) end)

show("signal behavior", function() return (workspace :: any).SignalBehavior end)
local event = Instance.new("BindableEvent")
for i = 1, 3 do
	event.Event:Connect(function(n) print("connection", i, "event", n) end)
end
event:Fire(1)
event:Fire(2)
for _, seconds in { 0.01, 0, 0.005 } do
	task.delay(seconds, print, "delay", seconds)
end
