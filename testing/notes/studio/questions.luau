-- Prints how Roblox behaves where no documentation says so. It changes nothing: what it makes has no parent.
-- `try.ps1` runs it, and `player.rbxlx` asks what needs a player. By hand: paste it into the command bar of Studio, and copy what the output shows.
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

-- Easing, at places where the usual formulas differ from others.
local tweens = game:GetService("TweenService")
for _, style in { "Exponential", "Elastic", "Back", "Bounce", "Circular" } do
	for _, way in { "In", "Out", "InOut" } do
		local line = {}
		for _, alpha in { 0, 0.001, 0.25, 0.5, 0.75, 0.999, 1 } do
			table.insert(line, string.format("%.9g", tweens:GetValue(alpha, (Enum.EasingStyle :: any)[style], (Enum.EasingDirection :: any)[way])))
		end
		print("easing", style, way, table.concat(line, " "))
	end
end

-- Those whose name is not that of the class.
for _, class in string.split("BindableEvent BindableFunction RemoteEvent RemoteFunction IntValue ObjectValue CFrameValue SpecialMesh BlockMesh CylinderMesh WedgePart CornerWedgePart TrussPart MeshPart Part Humanoid Camera Sound Weld Motor6D UICorner Folder Model Tool", " ") do
	local name = Instance.new(class :: any).Name
	if name ~= class then
		print("name of a new", class, "=>", name)
	end
end

local int = Instance.new("IntValue")
for _, given in { 1.5, 2.5, -1.5, 1.9, -1.9 } do
	int.Value = given
	print("IntValue", given, "=>", int.Value)
end

local folder = Instance.new("Folder")
folder.AttributeChanged:Connect(function(name) print("AttributeChanged", name, (folder :: any):GetAttribute(name)) end)
folder:SetAttribute("same", 1)
folder:SetAttribute("same", 1)
for _, name in { "a b", "RBXa", "", string.rep("a", 101) } do
	show(`attribute "{string.sub(name, 1, 10)}"`, function() folder:SetAttribute(name, 1) end)
end
show("attribute table", function() folder:SetAttribute("a", {} :: any) end)
show("attribute instance", function() folder:SetAttribute("a", folder :: any) end)

local part = Instance.new("Part")
show("property type", function() (part :: any).Anchored = 1 end)
show("property CFrame", function() (part :: any).CFrame = 1 end)
show("property enum", function() (part :: any).Material = "Nothing" end)
show("property read only", function() (part :: any).ClassName = "x" end)
show("callback read", function() return (Instance.new("BindableFunction") :: any).OnInvoke end)
show("callback not a function", function() (Instance.new("BindableFunction") :: any).OnInvoke = 1 end)

local passed = Instance.new("BindableFunction")
passed.OnInvoke = function(value)
	for key, held in value do
		print("through a bindable", type(key), tostring(key), "=>", tostring(held))
	end
end
for _, given in { { [true] = 1, [Enum.KeyCode.A] = 2 }, { [2] = "two", [5] = "five" }, { "one", key = "lost?" } } :: any do
	show("bindable", function() passed:Invoke(given) end)
end
show("cyclic", function() local t = {} :: any t.t = t passed:Invoke(t) end)

local http = game:GetService("HttpService")
print("GUID", http:GenerateGUID())
for name, value in { vector = Vector3.one, hole = { [1] = 1, [3] = 3 }, infinity = math.huge, nan = 0 / 0, empty = {}, mixed = { 1, a = 2 } } :: any do
	show("JSON " .. name, function() return http:JSONEncode(value) end)
end
show("JSON bad", function() return http:JSONDecode("{") end)

-- A tween with a delay that repeats: when does it start again?
task.spawn(function()
	local from = os.clock()
	local value = Instance.new("NumberValue")
	local tween = tweens:Create(value, TweenInfo.new(0.5, Enum.EasingStyle.Linear, Enum.EasingDirection.In, 2, false, 0.5), { Value = 1 })
	tween.Completed:Connect(function(state) print("tween ends", state.Name, string.format("%.2f", os.clock() - from)) end)
	tween:Play()
end)

-- What is still running prints before the script ends.
task.wait(4)
-- In two parts, as the output begins with this source.
print("END OF THE " .. "QUESTIONS")
