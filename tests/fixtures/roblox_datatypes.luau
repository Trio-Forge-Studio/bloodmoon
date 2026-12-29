-- Compiled with roblox-ts v3.0.0-dev-d850993
local keys = {
	[Enum.KeyCode.W] = true,
	[Enum.KeyCode.A] = true,
}
local names = {}
for _, item in Enum.KeyCode:GetEnumItems() do
	if keys[item] ~= nil then
		names[item] = item.Name
	end
end
local bind = {
	W = function()
		return print("up")
	end,
	Space = function()
		return print("jump")
	end,
}
local _result = bind[Enum.KeyCode.W.Name]
if _result ~= nil then
	_result()
end
local direction = {
	W = Vector2.yAxis,
	A = Vector2.new(-1, 0),
	S = Vector2.yAxis * -1,
	D = Vector2.xAxis,
}
local sum = Vector2.zero
for k, v in pairs(direction) do
	print(k)
	sum = sum + v
end
print(if sum.Magnitude > 0 then sum.Unit else sum)
local seq = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(1, 0) })
local colors = ColorSequence.new(Color3.new(), Color3.new(1, 1, 1))
local _exp = seq.Keypoints
local _arg0 = function(k)
	return k.Value
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp)
for _k, _v in _exp do
	_newValue[_k] = _arg0(_v, _k - 1, _exp)
end
-- ▲ ReadonlyArray.map ▲
print(_newValue, colors.Keypoints[1].Value:Lerp(colors.Keypoints[2].Value, 0.5):ToHex())
local range = NumberRange.new(1, 5)
print(range.Max - range.Min)
local when = DateTime.now()
print(when.UnixTimestamp, when:FormatLocalTime("LL", "en-us"), when:ToIsoDate())
local rng = Random.new(5)
local pick = function(list)
	return list[rng:NextInteger(0, #list - 1) + 1]
end
print(pick({ "a", "b" }), pick({ 1, 2 }), rng:NextUnitVector())
local px, py, pz, r00 = CFrame.new(1, 2, 3):GetComponents()
print(px + py + pz, r00)
local rx, ry, rz = CFrame.fromEulerAnglesYXZ(1, 2, 3):ToEulerAnglesYXZ()
print(math.deg(rx), ry, rz)
local u = UDim2.new(0, 1, 0, 2) + UDim2.fromOffset(3, 4) - UDim2.new()
print(u.X.Offset, u.Y.Scale, u.Width.Offset)
local phys = PhysicalProperties.new(Enum.Material.Ice)
print(phys.Density * 2)
print(BrickColor.random().Color.R, BrickColor.new("Bright red").Number, BrickColor.palette(4).Name)
local info = {
	Friction = phys.Friction,
}
local _condition = info.Friction
if _condition == nil then
	_condition = 0
end
print(_condition)
local axes = Axes.new(Enum.Axis.X)
local faces = Faces.new(Enum.NormalId.Top)
print(axes.X, faces.Top)
print(typeof(axes) == "Axes", typeof(5), type(5))
local a, b = string.find("hello", "l")
local m = string.match("key=value", "(%w+)=(%w+)")
print(a, b, m, string.split("x,y", ","), { string.byte("abc", 1, 2) }, string.format("%d", 5), utf8.char(65))
local s, count = string.gsub("aaa", "a", function(c)
	return string.upper(c)
end)
print(s, count, string.sub(`{string.rep(s, 2)}`, 1, 3), bit32.band(5, 3), bit32.band(5, 3))
return nil
