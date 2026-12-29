-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Lighting = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "services").Lighting
local ARENAS = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "arenas").ARENAS
local WeightedTable = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "weighted").WeightedTable
local pointOnCircle = TS.import(script, game:GetService("ServerScriptService"), "TS", "enemies", "targeting").pointOnCircle
-- The places enemies may come from, as the spawn point components report them.
local SpawnPointSet
do
	SpawnPointSet = setmetatable({}, {
		__tostring = function()
			return "SpawnPointSet"
		end,
	})
	SpawnPointSet.__index = SpawnPointSet
	function SpawnPointSet.new(...)
		local self = setmetatable({}, SpawnPointSet)
		return self:constructor(...) or self
	end
	function SpawnPointSet:constructor()
		self.points = {}
	end
	function SpawnPointSet:add(part, weight)
		if weight == nil then
			weight = 1
		end
		self.points[part] = math.max(weight, 0.01)
	end
	function SpawnPointSet:remove(part)
		self.points[part] = nil
	end
	function SpawnPointSet:size()
		-- ▼ ReadonlyMap.size ▼
		local _size = 0
		for _ in self.points do
			_size += 1
		end
		-- ▲ ReadonlyMap.size ▲
		return _size
	end
	function SpawnPointSet:pick(rng)
		local weighted = WeightedTable.new()
		for part, weight in self.points do
			weighted:add(part, weight)
		end
		local part = weighted:pick(rng)
		if part then
			local size = part.Size
			local offset = Vector3.new((rng:next() - 0.5) * size.X, size.Y / 2 + 3, (rng:next() - 0.5) * size.Z)
			return part.Position + offset
		end
		return pointOnCircle(Vector3.new(0, 3, 0), 60 + rng:next() * 20, rng:next() * math.pi * 2)
	end
end
local spawnPoints = SpawnPointSet.new()
-- The hardest arena that the median player is high enough for.
local function chooseArena(levels)
	local _array = {}
	local _length = #_array
	table.move(levels, 1, #levels, _length + 1, _array)
	TS.sort(_array, function(a, b)
		return a < b
	end)
	local sorted = _array
	local median = if #sorted == 0 then 1 else sorted[math.floor(#sorted / 2) + 1]
	local best = ARENAS[1]
	for _, arena in ARENAS do
		if arena.minLevel <= median and arena.minLevel >= best.minLevel then
			best = arena
		end
	end
	return best
end
local function applyLighting(arena)
	local _binding = arena.lighting
	local ambient = _binding.ambient
	local fogEnd = _binding.fogEnd
	Lighting.Ambient = ambient
	Lighting.OutdoorAmbient = ambient
	Lighting.FogEnd = fogEnd
	Lighting.FogColor = ambient:Lerp(Color3.new(0, 0, 0), 0.4)
end
return {
	chooseArena = chooseArena,
	applyLighting = applyLighting,
	SpawnPointSet = SpawnPointSet,
	spawnPoints = spawnPoints,
}
