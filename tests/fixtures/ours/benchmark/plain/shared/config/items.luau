-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local ARMOR = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "armor").ARMOR
local _consumables = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "consumables")
local CONSUMABLES = _consumables.CONSUMABLES
local MATERIALS = _consumables.MATERIALS
local WEAPONS = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "weapons").WEAPONS
local EXTRA_ITEMS = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "content").EXTRA_ITEMS
local byId = {}
local function register(list)
	for _, item in list do
		if byId[item.id] ~= nil then
			error(`Item {item.id} is defined twice`)
		end
		byId[item.id] = item
	end
end
register(WEAPONS)
register(ARMOR)
register(CONSUMABLES)
register(MATERIALS)
register(EXTRA_ITEMS)
local function getItem(id)
	return byId[id]
end
local function expectItem(id)
	local item = byId[id]
	if not item then
		error(`Unknown item {id}`)
	end
	return item
end
local function isItemOfKind(item, kind)
	return item.kind == kind
end
local function getItemOfKind(id, kind)
	local item = byId[id]
	return if item ~= nil and isItemOfKind(item, kind) then item else nil
end
local function allItems()
	local list = {}
	for _, item in byId do
		table.insert(list, item)
	end
	TS.sort(list, function(a, b)
		return if a.rarity ~= b.rarity then a.rarity < b.rarity else a.name < b.name
	end)
	return list
end
local function itemCount()
	-- ▼ ReadonlyMap.size ▼
	local _size = 0
	for _ in byId do
		_size += 1
	end
	-- ▲ ReadonlyMap.size ▲
	return _size
end
return {
	getItem = getItem,
	expectItem = expectItem,
	isItemOfKind = isItemOfKind,
	getItemOfKind = getItemOfKind,
	allItems = allItems,
	itemCount = itemCount,
}
