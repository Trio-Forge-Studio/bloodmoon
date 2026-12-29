-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `undefined` as a key: a `Map`, a `Set` and an object of JavaScript hold it, and a table of Luau takes no `nil`.
local none = ({ 1 })[6]
local map = {
	[1] = "one",
}
local set = {
	[1] = true,
}
print("map.set:", (pcall(function()
	map[none] = "none"
	return map
end)))
print("set.add:", (pcall(function()
	set[none] = true
	return set
end)))
print("new Map:", (pcall(function()
	return {
		[none] = 1,
	}
end)))
print("an object:", (pcall(function()
	return {
		[none] = 1,
	}
end)))
print("map.delete:", (pcall(function()
	-- ▼ Map.delete ▼
	local _valueExisted = map[none] ~= nil
	map[none] = nil
	-- ▲ Map.delete ▲
	return _valueExisted
end)))
print("set.delete:", (pcall(function()
	-- ▼ Set.delete ▼
	local _valueExisted = set[none] ~= nil
	set[none] = nil
	-- ▲ Set.delete ▲
	return _valueExisted
end)))
local record = {
	[1] = 1,
}
print("delete:", (pcall(function()
	record[none] = nil
end)))
-- To ask for it is no error, and gives nothing.
local other = {
	[1] = "one",
}
local others = {
	[1] = true,
}
print((other[none]), other[none] ~= nil, others[none] ~= nil)
-- ▼ ReadonlyMap.size ▼
local _size = 0
for _ in other do
	_size += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlySet.size ▼
local _size_1 = 0
for _ in others do
	_size_1 += 1
end
-- ▲ ReadonlySet.size ▲
print(_size, _size_1)
return nil
