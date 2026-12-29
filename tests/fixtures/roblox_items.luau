-- Compiled with roblox-ts v3.0.0-dev-d850993
-- inventory with nested generics, getters through methods, enums, namespaces
local Rarity = {
	Common = "common",
	Rare = "rare",
}
local Items = {}
do
	local _container = Items
	local registry = {}
	local function register(id, make)
		registry[id] = make
		return make
	end
	_container.register = register
	local get = function(id)
		return registry[id]
	end
	_container.get = get
	local all = function()
		local out = {}
		local _arg0 = function(_, k)
			table.insert(out, k)
			return #out
		end
		for _k, _v in registry do
			_arg0(_v, _k, registry)
		end
		return out
	end
	_container.all = all
end
local hat = Items.register("hat", function(owner)
	local mesh = Instance.new("Accessory")
	mesh.Name = `{owner.Name}Hat`
	mesh.AttachmentPoint = CFrame.new(0, 0.5, 0)
	return {
		id = "hat",
		slot = 0,
		rarity = Rarity.Rare,
		mesh = mesh,
	}
end)
local function equip(player, id)
	local _made = Items.get(id)
	if _made ~= nil then
		_made = _made(player)
	end
	local made = _made
	if made == nil then
		return false
	end
	local _humanoid = player.Character
	if _humanoid ~= nil then
		_humanoid = _humanoid:FindFirstChildOfClass("Humanoid")
	end
	local humanoid = _humanoid
	if made.slot == 0 and made.mesh ~= nil then
		local _result = humanoid
		if _result ~= nil then
			_result:AddAccessory(made.mesh)
		end
	elseif made.rarity == Rarity.Common then
		print("plain")
	end
	return humanoid ~= nil
end
for _, player in game:GetService("Players"):GetPlayers() do
	if equip(player, "hat") then
		print(hat(player).mesh.Name)
	end
end
print(table.concat(Items.all(), ", "), Rarity.Common, 10)
local attributes = Instance.new("Part")
attributes:SetAttribute("Power", 5)
local power = attributes:GetAttribute("Power")
if type(power) == "number" then
	print(power + 1)
end
local attrs = attributes:GetAttributes()
for k, v in attrs do
	print(k, if typeof(v) == "Color3" then v.R else v)
end
attributes:GetAttributeChangedSignal("Power"):Connect(function()
	return print((attributes:GetAttribute("Power")))
end)
attributes.AttributeChanged:Connect(function(name)
	return print(#name)
end)
local _binding = attributes.Position
local x = _binding.X
local y = _binding.Y
local r, g, b = attributes.Color.R, attributes.Color.G, attributes.Color.B
print(x + y, r + g + b)
local speed = 5
speed ^= 2
speed %= 7
speed = bit32.lshift(speed, 1)
if not (speed ~= 0 and speed == speed and speed) then
	speed = 3
end
print(speed)
attributes.Size = (attributes.Size * 2 + Vector3.new(1, 0, 0)) / Vector3.new(2, 2, 2)
attributes.CFrame = (attributes.CFrame + attributes.CFrame.LookVector * 4) * CFrame.fromAxisAngle(Vector3.yAxis, math.pi)
attributes.Transparency += 0.1
attributes.Name ..= "x"
local material = attributes.Material
repeat
	local _fallthrough = false
	local _caseValue = Enum.Material.Wood
	if material == _caseValue then
		_fallthrough = true
	end
	if not _fallthrough then
		local _caseValue_1 = Enum.Material.WoodPlanks
		_fallthrough = material == _caseValue_1
	end
	if _fallthrough then
		print("wood")
		break
	end
	local _caseValue_1 = Enum.Material.Neon
	if material == _caseValue_1 then
		local l = Instance.new("PointLight")
		l.Parent = attributes
		l.Color = attributes.Color
		break
	end
	print(material.Name, material.Value, material.EnumType == Enum.Material)
until true
return nil
