-- Compiled with roblox-ts v3.0.0-dev-d850993
local RS = game:GetService("ReplicatedStorage")
local _binding = RS.remotes
local buy = _binding.buy
local notify = _binding.notify
local aim = _binding.aim
local bus = Instance.new("BindableEvent")
local ask = Instance.new("BindableFunction")
ask.OnInvoke = function(n)
	return `{n * 2}`
end
print(#ask:Invoke(4))
bus.Event:Connect(function(what, amount)
	return print(string.lower(what), amount % 3)
end)
bus:Fire("Hello", 7)
local what, amount = bus.Event:Wait()
print(what, amount)
local stock = {
	sword = 3,
	shield = 0,
}
buy.OnServerInvoke = function(player, item, count)
	if not (type(item) == "string") or not (type(count) == "number") then
		return false
	end
	local left = stock[item]
	if left == nil or left < count then
		notify:FireClient(player, `no {item}`, "warn")
		return false
	end
	stock[item] = left - count
	notify:FireAllClients(`{player.Name} bought {count} {item}{if count == 1 then "" else "s"}`)
	return true
end
local last = {}
aim.OnServerEvent:Connect(function(player, at)
	if not (typeof(at) == "Vector3") then
		return nil
	end
	local before = last[player]
	if before and (at - before).Magnitude > 50 then
		return nil
	end
	last[player] = at
end)
local function ray(origin, direction, ignore)
	local params = RaycastParams.new()
	params.FilterType = Enum.RaycastFilterType.Exclude
	local _array = {}
	local _length = #_array
	table.move(ignore, 1, #ignore, _length + 1, _array)
	params.FilterDescendantsInstances = _array
	local hit = game:GetService("Workspace"):Raycast(origin, direction * 100, params)
	return hit and {
		part = hit.Instance,
		at = hit.Position,
		normal = hit.Normal,
		material = hit.Material,
	}
end
local hit = ray(Vector3.zero, Vector3.yAxis * -1, {})
if hit then
	print(hit.part.Name, hit.at:Dot(hit.normal), if hit.material == Enum.Material.Grass then "grass" else hit.material.Name)
end
local region = Region3.new(Vector3.new(-1, -1, -1), Vector3.one):ExpandToGrid(4)
print(region.Size.X, region.CFrame.Position)
return nil
