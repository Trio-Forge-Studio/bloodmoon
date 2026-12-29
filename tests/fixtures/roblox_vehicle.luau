-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A vehicle: constraints, attachments, vectors and frames.
local RunService = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")
local KEYS = {
	[Enum.KeyCode.W.Name] = 1,
	[Enum.KeyCode.S.Name] = -1,
}
local Vehicle
do
	Vehicle = {}
	function Vehicle:constructor(model)
		self.model = model
		self.wheels = {}
		self.speed = 0
		for _, d in model:GetDescendants() do
			if not d:IsA("SpringConstraint") then
				continue
			end
			local _part = d.Attachment1
			if _part ~= nil then
				_part = _part.Parent
			end
			local part = _part
			local _result = part
			if _result ~= nil then
				_result = _result:IsA("BasePart")
			end
			if not _result then
				continue
			end
			table.insert(self.wheels, {
				part = part,
				spring = d,
				motor = part:FindFirstChildWhichIsA("HingeConstraint"),
				steer = string.sub(part.Name, 1, 1) == "F",
			})
		end
		model.Seat:GetPropertyChangedSignal("Occupant"):Connect(function()
			return self:seat(model.Seat.Occupant)
		end)
	end
	function Vehicle:seat(h)
		if h then
			h.JumpPower = 0
		end
	end
	function Vehicle:step(dt)
		local _binding = self.model.Seat
		local frame = _binding.CFrame
		local velocity = _binding.AssemblyLinearVelocity
		local forward = velocity:Dot(frame.LookVector)
		local throttle = 0
		for name, sign in pairs(KEYS) do
			if UserInputService:IsKeyDown(Enum.KeyCode[name]) then
				throttle += sign
			end
		end
		self.speed = math.clamp(self.speed + throttle * dt * 10, -self.top, self.top)
		for _, _binding_1 in self.wheels do
			local part = _binding_1.part
			local motor = _binding_1.motor
			local steer = _binding_1.steer
			if motor then
				motor.AngularVelocity = self.speed / (part.Size.Y / 2)
			end
			local side = frame.RightVector * -velocity:Dot(frame.RightVector) * (part.Mass * (if steer then 2 else 1))
			part:ApplyImpulseAtPosition(side * dt, part.Position - Vector3.new(0, part.Size.Y / 2))
		end
		return forward, frame:ToObjectSpace(CFrame.new(self.model:GetPivot().Position)).Position.Magnitude
	end
end
local Car
do
	local super = Vehicle
	Car = setmetatable({}, {
		__tostring = function()
			return "Car"
		end,
		__index = super,
	})
	Car.__index = Car
	function Car.new(...)
		local self = setmetatable({}, Car)
		return self:constructor(...) or self
	end
	function Car:constructor(...)
		super.constructor(self, ...)
		self.top = 80
	end
	function Car:seat(h)
		super.seat(self, h)
		for _, l in self.model.Lights:GetChildren() do
			l.Enabled = h ~= nil
			l.Color = l.Color:Lerp(Color3.fromHex("#ff0000"), 0.5)
		end
	end
end
local car = Car.new(m)
local total = 0
local link
link = RunService.PreSimulation:Connect(function(dt)
	local f, d = car:step(dt)
	total += f * d
	if total > 1e6 then
		link:Disconnect()
	end
end)
local _exp = table.create(3, Vector3int16.new(1, 2, 3))
local _arg0 = function(v)
	return (v + Vector3int16.new(1)).X
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp)
for _k, _v in _exp do
	_newValue[_k] = _arg0(_v, _k - 1, _exp)
end
-- ▲ ReadonlyArray.map ▲
local grid = _newValue
local region = Region3.new(Vector3.zero, Vector3.one * 4):ExpandToGrid(4)
local ray = Ray.new(Vector3.zero, Vector3.yAxis)
print(ray:ClosestPoint(region.CFrame.Position), region.Size.X, grid)
print(Vector2.new(1, 2):Lerp(Vector2.one, 0.5):Angle(Vector2.xAxis), Vector3.FromNormalId(Enum.NormalId.Top), Rect.new(0, 0, 1, 1).Width, NumberRange.new(1, 2).Max, Faces.new(Enum.NormalId.Top).Top, BrickColor.random().Color.R, (UDim2.new(0, 1, 0, 1) + UDim2.fromOffset(1, 2)).X.Offset)
return {
	Vehicle = Vehicle,
	Car = Car,
}
