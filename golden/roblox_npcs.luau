-- Compiled with roblox-ts v3.0.0-dev-d850993
local PathfindingService = game:GetService("PathfindingService")
local Workspace = game:GetService("Workspace")
local Entity
do
	Entity = {}
	function Entity:constructor(model)
		self.model = model
		local h = model:FindFirstChildOfClass("Humanoid")
		assert(h, "no humanoid")
		self.humanoid = h
	end
	function Entity:position()
		return self.model:GetPivot().Position
	end
	function Entity:alive()
		return self.humanoid.Health > 0
	end
end
local Npc
do
	local super = Entity
	Npc = setmetatable({}, {
		__tostring = function()
			return "Npc"
		end,
		__index = super,
	})
	Npc.__index = Npc
	function Npc.new(...)
		local self = setmetatable({}, Npc)
		return self:constructor(...) or self
	end
	function Npc:constructor(model, speed)
		if speed == nil then
			speed = 16
		end
		super.constructor(self, model)
		self.speed = speed
		self.state = {
			kind = "idle",
			since = os.clock(),
		}
		self.humanoid.Died:Once(function()
			self.state = {
				kind = "dead",
			}
		end)
		self.humanoid.WalkSpeed = speed
	end
	function Npc:update(dt)
		local _exp = self.state.kind
		repeat
			if _exp == "idle" then
				local near = self:nearest()
				if near ~= nil and os.clock() - self.state.since > 1 then
					self.state = {
						kind = "chase",
						target = near,
					}
				end
				break
			end
			if _exp == "chase" then
				self:chase(self.state.target)
				if (self.state.target:GetPivot().Position - self:position()).Magnitude > 60 + dt then
					self.state = {
						kind = "idle",
						since = os.clock(),
					}
				end
				break
			end
			self.model.HumanoidRootPart.Voice:Stop()
		until true
	end
	function Npc:nearest()
		local best
		local least = math.huge
		for _, player in game:GetService("Players"):GetPlayers() do
			local character = player.Character
			local _result = character
			if _result ~= nil then
				_result = _result.PrimaryPart
			end
			if not _result then
				continue
			end
			local distance = (character.PrimaryPart.Position - self:position()).Magnitude
			if distance < least then
				best, least = character, distance
			end
		end
		return best
	end
	function Npc:chase(target)
		local path = PathfindingService:CreatePath({
			AgentRadius = 2,
			AgentCanJump = true,
			Costs = {
				Water = 20,
			},
		})
		path:ComputeAsync(self:position(), target:GetPivot().Position)
		if path.Status ~= Enum.PathStatus.Success then
			return nil
		end
		local points = path:GetWaypoints()
		local nxt = points[2]
		local _result = nxt
		if _result ~= nil then
			_result = _result.Action
		end
		if _result == Enum.PathWaypointAction.Jump then
			self.humanoid:ChangeState(Enum.HumanoidStateType.Jumping)
		end
		self.humanoid:MoveTo(nxt.Position, target.PrimaryPart)
	end
end
local _exp = Workspace:GetDescendants()
local _arg0 = function(d)
	return d:IsA("Model") and d.Name == "Npc"
end
-- ▼ ReadonlyArray.filter ▼
local _newValue = {}
local _length = 0
for _k, _v in _exp do
	if _arg0(_v, _k - 1, _exp) == true then
		_length += 1
		_newValue[_length] = _v
	end
end
-- ▲ ReadonlyArray.filter ▲
local _arg0_1 = function(m)
	return Npc.new(m, m:GetAttribute("speed"))
end
-- ▼ ReadonlyArray.map ▼
local _newValue_1 = table.create(#_newValue)
for _k, _v in _newValue do
	_newValue_1[_k] = _arg0_1(_v, _k - 1, _newValue)
end
-- ▲ ReadonlyArray.map ▲
local npcs = _newValue_1
game:GetService("RunService").Heartbeat:Connect(function(dt)
	for _, n in npcs do
		if n:alive() then
			n:update(dt)
		end
	end
end)
return nil
