-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `key in map` says whether the map has the key, since Luau keeps the entries of a map as the fields of its table. For JavaScript they are no
-- properties, but the methods are.
local counts = {
	apple = 2,
}
local seen = {
	[3] = true,
}
local list = { "first" }
print(counts.apple ~= nil, counts.apple ~= nil)
print(seen[3] ~= nil, seen[3] ~= nil)
print(counts.pear ~= nil, seen[4] ~= nil)
print(counts.get ~= nil, list.push ~= nil)
local fruit = {
	apple = 2,
}
print(fruit.apple ~= nil, fruit.pear ~= nil)
return nil
