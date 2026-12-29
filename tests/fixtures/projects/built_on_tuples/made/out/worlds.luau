-- Compiled with roblox-ts v3.0.0-dev-d850993
local function walk(world)
	for id, parts in world do
		-- ▼ ReadonlyMap.size ▼
		local _size = 0
		for _ in parts do
			_size += 1
		end
		-- ▲ ReadonlyMap.size ▲
		print(id, _size)
	end
end
return {
	walk = walk,
}
