-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A tuple spread into an object: its places are read from the new table as from the tuple.
local pick = function(value)
	return value
end
local pair = pick({ 10, "ten" })
local key = pick(1)
local _object = table.clone(pair)
setmetatable(_object, nil)
local alone = _object
print("alone", alone[1], alone[2], alone[key + 1])
local _object_1 = table.clone(pair)
setmetatable(_object_1, nil)
_object_1.name = "a"
local named = _object_1
print("named", named[1], named[2], named.name)
local _object_2 = table.clone(pair)
setmetatable(_object_2, nil)
local first = _object_2[1]
print("first", first)
local _object_3 = table.clone(pick({ 10, "ten" }))
setmetatable(_object_3, nil)
local fixed = _object_3
print("readonly", fixed[1], fixed[2])
local _object_4 = table.clone(pick({ 1, "a", "b" }))
setmetatable(_object_4, nil)
local open = _object_4
print("open", open[1], open[2], open[3])
local function bound(value)
	local _object_5 = table.clone(value)
	setmetatable(_object_5, nil)
	local copy = _object_5
	print("bound", copy[1], copy[2])
end
bound(pair)
local args = function(...)
	local given = { ... }
	local _object_5 = table.clone(given)
	setmetatable(_object_5, nil)
	local copy = _object_5
	print("parameters", copy[1], copy[2])
end
args(10, "ten")
return {
	bound = bound,
	args = args,
}
