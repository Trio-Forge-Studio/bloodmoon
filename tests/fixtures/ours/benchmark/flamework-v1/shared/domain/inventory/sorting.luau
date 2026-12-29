-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local getItem = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "config", "items").getItem
-- A comparator in Luau's style: whether `a` goes before `b`.
local function by(key, descending)
	if descending == nil then
		descending = false
	end
	return function(a, b)
		return if descending then key(a) > key(b) else key(a) < key(b)
	end
end
-- Alphabetical, ignoring case.
local function byText(key)
	return function(a, b)
		return string.lower(key(a)) < string.lower(key(b))
	end
end
-- Tries each comparator in turn until one tells the two apart.
local function thenBy(...)
	local comparators = { ... }
	return function(a, b)
		for _, compare in comparators do
			if compare(a, b) then
				return true
			end
			if compare(b, a) then
				return false
			end
		end
		return false
	end
end
local KIND_ORDER = {
	weapon = 0,
	armor = 1,
	consumable = 2,
	material = 3,
}
local SORTS = {
	rarity = thenBy(by(function(r)
		return r.definition.rarity
	end, true), byText(function(r)
		return r.definition.name
	end)),
	name = thenBy(byText(function(r)
		return r.definition.name
	end), by(function(r)
		return r.stack.key
	end)),
	kind = thenBy(by(function(r)
		return KIND_ORDER[r.definition.kind]
	end), by(function(r)
		return r.definition.rarity
	end, true)),
	newest = by(function(r)
		return r.stack.key
	end, true),
}
local function matches(_param, filter)
	local definition = _param.definition
	if filter.kinds and not (filter.kinds[definition.kind] ~= nil) then
		return false
	end
	if filter.minRarity ~= nil and definition.rarity < filter.minRarity then
		return false
	end
	if filter.search ~= nil and filter.search ~= "" then
		local found = string.find(string.lower(definition.name), string.lower(filter.search), 1, true)
		if found == nil then
			return false
		end
	end
	return true
end
-- The stacks to show, in the order to show them. Stacks of items that no longer exist are left out.
local function arrange(stacks, mode, filter)
	if filter == nil then
		filter = {}
	end
	local resolved = {}
	for _, stack in stacks do
		local definition = getItem(stack.item)
		if definition then
			table.insert(resolved, {
				stack = stack,
				definition = definition,
			})
		end
	end
	local _arg0 = function(r)
		return matches(r, filter)
	end
	-- ▼ ReadonlyArray.filter ▼
	local _newValue = {}
	local _length = 0
	for _k, _v in resolved do
		if _arg0(_v, _k - 1, resolved) == true then
			_length += 1
			_newValue[_length] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	local _arg0_1 = SORTS[mode]
	TS.sort(_newValue, _arg0_1)
	local _arg0_2 = function(r)
		return r.stack
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue_1 = table.create(#_newValue)
	for _k, _v in _newValue do
		_newValue_1[_k] = _arg0_2(_v, _k - 1, _newValue)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue_1
end
return {
	by = by,
	byText = byText,
	thenBy = thenBy,
	arrange = arrange,
}
