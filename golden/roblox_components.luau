-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Components bound to tagged instances, with attributes checked by guards.
local CollectionService = game:GetService("CollectionService")
local num = function(v)
	return type(v) == "number"
end
local str = function(v)
	return type(v) == "string"
end
local optional = function(g)
	return function(v)
		return v == nil or g(v)
	end
end
local Component
do
	Component = {}
	function Component:constructor(instance)
		self.instance = instance
		self.links = {}
	end
	function Component:read(guards)
		local out = {}
		for name, guard in pairs(guards) do
			local value = self.instance:GetAttribute(name)
			assert(guard(value), `{self.instance:GetFullName()}: bad {name}`)
			out[name] = value
			table.insert(self.links, self.instance:GetAttributeChangedSignal(name):Connect(function()
				out[name] = (self.instance:GetAttribute(name))
				return out
			end))
		end
		self.attributes = out
		return self
	end
	function Component:stop()
		for _, l in self.links do
			if type(l) == "function" then
				l()
			else
				l:Disconnect()
			end
		end
		table.clear(self.links)
	end
end
local DOOR = {
	speed = num,
	label = optional(str),
}
local Door
do
	local super = Component
	Door = setmetatable({}, {
		__tostring = function()
			return "Door"
		end,
		__index = super,
	})
	Door.__index = Door
	function Door.new(...)
		local self = setmetatable({}, Door)
		return self:constructor(...) or self
	end
	function Door:constructor(...)
		super.constructor(self, ...)
		self.open = false
	end
	function Door:start()
		local prompt = Instance.new("ProximityPrompt", self.instance.Hinge)
		local _condition = self.attributes.label
		if _condition == nil then
			_condition = "Open"
		end
		prompt.ActionText = _condition
		local _exp = self.links
		-- ▼ Array.push ▼
		table.insert(_exp, prompt.Triggered:Connect(function(who)
			return self:toggle(who)
		end))
		table.insert(_exp, function()
			return prompt:Destroy()
		end)
		-- ▲ Array.push ▲
	end
	function Door:toggle(who)
		self.open = not self.open
		local turn = CFrame.fromEulerAnglesYXZ(0, math.rad(if self.open then 90 else -90) * self.attributes.speed, 0)
		self.instance:PivotTo(self.instance:GetPivot() * turn)
		print(`{who.DisplayName} {if self.open then "opened" else "closed"} {self.instance.Name}`)
	end
end
local function bind(tag, make, guards, is)
	local live = {}
	local add = function(i)
		if not is(i) then
			return nil
		end
		local c = make(i):read(guards)
		live[i] = c
		local _self = c
		local _result = _self.start
		if _result ~= nil then
			_result(_self)
		end
	end
	local _exp = CollectionService:GetTagged(tag)
	for _k, _v in _exp do
		add(_v, _k - 1, _exp)
	end
	CollectionService:GetInstanceAddedSignal(tag):Connect(add)
	CollectionService:GetInstanceRemovedSignal(tag):Connect(function(i)
		local _result = live[i]
		if _result ~= nil then
			_result:stop()
		end
		live[i] = nil
	end)
	return live
end
local doors = bind("Door", function(i)
	return Door.new(i)
end, DOOR, function(i)
	return i:IsA("Model") and i:FindFirstChild("Hinge") ~= nil
end)
-- ▼ ReadonlyMap.size ▼
local _size = 0
for _ in doors do
	_size += 1
end
-- ▲ ReadonlyMap.size ▲
print(_size)
return nil
