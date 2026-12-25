-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Remotes by name, animations, enums in switches, stats, overlaps and paths. One of its unions of numbers stands in another order than TypeScript's: `docs/flamework.md` says why at BrickColor.
local Router
do
	Router = setmetatable({}, {
		__tostring = function()
			return "Router"
		end,
	})
	Router.__index = Router
	function Router.new(...)
		local self = setmetatable({}, Router)
		return self:constructor(...) or self
	end
	function Router:constructor()
		self.map = {}
	end
	function Router:on(k, h)
		self.map[k] = h
		return self
	end
	function Router:call(k, p, ...)
		local a = { ... }
		local _result = self.map[k]
		if _result ~= nil then
			_result = _result(p, unpack(a))
		end
		return _result
	end
end
local r = Router.new():on("buy", function(p, id, n)
	return p.Name == id and n > 0
end):on("name", function(p)
	return p.DisplayName
end)
print((r:call("buy", pl, "a", 1)), (r:call("name", pl)))
local e = Instance.new("BindableEvent")
e.Event:Connect(function(a, b)
	return print(b * a)
end)
local a, b = e.Event:Wait()
print(b + Vector3.new(a))
local function anim(h, id)
	local an = Instance.new("Animation")
	an.AnimationId = id
	local animator = h:FindFirstChildOfClass("Animator") or Instance.new("Animator", h)
	local track = animator:LoadAnimation(an)
	track.Priority = Enum.AnimationPriority.Action
	track:GetMarkerReachedSignal("hit"):Connect(function(v)
		return print(v)
	end)
	return track
end
print(anim(pl.Character:WaitForChild("Humanoid"), "rbxassetid://1").Length)
local byRarity = {
	Ball = 1,
	Block = 2,
	Cylinder = 3,
	Wedge = 4,
	CornerWedge = 5,
	Capsule = 6,
}
for _, item in Enum.PartType:GetEnumItems() do
	print(byRarity[item.Name], item.Value)
end
local key = Enum.KeyCode.A
repeat
	local _caseValue = Enum.KeyCode.A
	if key == _caseValue then
		print("a")
		break
	end
	local _caseValue_1 = Enum.KeyCode.B
	if key == _caseValue_1 then
		print("b")
		break
	end
	print(key.Name)
until true
local stats = pl:WaitForChild("leaderstats")
stats.Coins.Value += 5
stats.Gems.Value += 1
for _, n in { "Coins", "Gems" } do
	stats[n].Changed:Connect(function(v)
		return print(n, v * 2)
	end)
end
local mouse = pl:GetMouse()
local _result = mouse.Target
if _result ~= nil then
	_result = _result.Parent
	if _result ~= nil then
		_result = _result:IsA("Model")
	end
end
if _result then
	print((select(2, mouse.Target.Parent:GetBoundingBox())).X)
end
local overlap = OverlapParams.new()
overlap.FilterDescendantsInstances = { pl.Character }
overlap.FilterType = Enum.RaycastFilterType.Exclude
local _exp = game.Workspace:GetPartBoundsInBox(CFrame.new(), Vector3.one, overlap)
local _arg0 = function(p)
	return p.CanCollide
end
-- ▼ ReadonlyArray.some ▼
local _result_1 = false
for _k, _v in _exp do
	if _arg0(_v, _k - 1, _exp) then
		_result_1 = true
		break
	end
end
-- ▲ ReadonlyArray.some ▲
print(_result_1, game:GetService("Players") == pl.Parent)
local rng = Random.new(1)
print(rng:NextInteger(1, 2), rng:NextUnitVector().X, tick() - os.clock(), string.format("%d", 3), #"abc")
local m0, m1 = string.match("k=v", "(%w+)=(%w+)")
print(m0, m1)
task.spawn(function(n)
	return print(n)
end, 1)
task.delay(1, function() end)
local th = coroutine.create(function() end)
task.cancel(th)
local pathfind = game:GetService("PathfindingService"):CreatePath({
	AgentRadius = 2,
	Costs = {
		Water = 20,
	},
})
pathfind:ComputeAsync(Vector3.zero, Vector3.one)
if pathfind.Status == Enum.PathStatus.Success then
	for _, w in pathfind:GetWaypoints() do
		print(w.Position, w.Action == Enum.PathWaypointAction.Jump)
	end
end
return nil
