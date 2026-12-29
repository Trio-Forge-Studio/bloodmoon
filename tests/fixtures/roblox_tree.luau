-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A typed tree, remotes, properties by name, attributes, sequences and frames.
local _binding = tree.A
local Root = _binding.Root
local Hum = _binding.Hum
local B = tree.B
local C = tree.C
Root.Att.WorldPosition = Root.CFrame:PointToWorldSpace(Root.Size / 2)
Hum.Died:Once(function()
	return tree.A:Destroy()
end)
B.OnServerEvent:Connect(function(p, x, y)
	return print(p.Name, if type(x) == "number" then x + 1 else 0, y)
end)
B:FireAllClients(1, "a")
B:FireAllClients(1)
C.OnServerInvoke = function(p, a)
	return type(a) == "string", nil
end
local ok, value = pcall(function()
	return C:InvokeServer("k")
end)
print(ok, value)
local props = {
	Anchored = true,
	Size = Vector3.one,
	Color = Color3.fromRGB(1, 2, 3),
}
local part = Instance.new("Part")
for k, v in pairs(props) do
	part[k] = v
end
local function make(k, p, ...)
	local kids = { ... }
	local i = Instance.new(k)
	for n, v in pairs(p) do
		i[n] = v
	end
	for _, kid in kids do
		kid.Parent = i
	end
	return i
end
local f = make("Frame", {
	Size = UDim2.fromScale(1, 1),
	BackgroundTransparency = 0.5,
}, make("UICorner", {
	CornerRadius = UDim.new(0, 4),
}))
f:GetPropertyChangedSignal("AbsoluteSize"):Connect(function()
	return print(f.AbsoluteSize.X / f.AbsoluteSize.Y)
end)
f.InputBegan:Connect(function(i)
	if i.UserInputType == Enum.UserInputType.MouseButton1 then
		f:TweenPosition(UDim2.new(0, 1, 0, 1), "Out", "Quad", 1, true)
	end
end)
local attrs = part:GetAttributes()
local _arg0 = function(v, k)
	return print(k, v)
end
for _k, _v in attrs do
	_arg0(_v, _k, attrs)
end
local hp = part:GetAttribute("Health")
if type(hp) == "number" then
	part:SetAttribute("Health", hp - 1)
end
local _exp = tree:GetChildren()
local _arg0_1 = function(c)
	return c:IsA("BasePart")
end
-- ▼ ReadonlyArray.filter ▼
local _newValue = {}
local _length = 0
for _k, _v in _exp do
	if _arg0_1(_v, _k - 1, _exp) == true then
		_length += 1
		_newValue[_length] = _v
	end
end
-- ▲ ReadonlyArray.filter ▲
local _arg0_2 = function(c)
	return c.AssemblyMass
end
-- ▼ ReadonlyArray.map ▼
local _newValue_1 = table.create(#_newValue)
for _k, _v in _newValue do
	_newValue_1[_k] = _arg0_2(_v, _k - 1, _newValue)
end
-- ▲ ReadonlyArray.map ▲
local kids = _newValue_1
print(math.max(unpack(kids)), table.concat(kids, ","))
local seq = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(1, 0) })
print(seq.Keypoints[1].Value, #ColorSequence.new(Color3.new()).Keypoints)
local cf = CFrame.new(1, 2, 3) * CFrame.lookAt(Vector3.zero, Vector3.xAxis) + Vector3.one - Vector3.zAxis
local x, y, z, r00 = cf:GetComponents()
local rx, ry = cf:ToOrientation()
local v = cf * Vector3.new(1, 2, 3)
print(x + y + z + r00, rx * ry, v * -1, v // 2, (cf:Inverse() * cf).Position:Dot(v))
local vb = if v.X > 0 and v.Magnitude ~= 0 then v.Unit else nil
local _result = vb
if _result ~= nil then
	_result = _result:Cross(v).X
end
local _result_1 = vb
if _result_1 ~= nil then
	_result_1 = _result_1 * 2
	if _result_1 ~= nil then
		_result_1 = _result_1.Y
	end
end
print(_result, _result_1)
return nil
