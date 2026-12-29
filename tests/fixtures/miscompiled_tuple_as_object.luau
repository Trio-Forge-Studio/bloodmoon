-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A list keeps its first value at 1 in Luau. A type that names the places as fields reads them from 0.
local pick = function(value)
	return value
end
local pair = pick({ 10, "ten" })
print("list", pair[1], pair[2])
local plain = pair
print("variable", plain[0], plain[1])
local wants = function(value)
	return `{value[0]} {value[1]}`
end
print("argument", wants(pair))
local by = pick({ 10, 20 })
print("index", by[0], by[1])
local first = pair[1]
local second = pair[2]
print("pattern", first, second)
local back = plain
print("back", back[1], back[2])
return nil
