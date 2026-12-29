-- Compiled with roblox-ts v3.0.0-dev-d850993
-- An `ArrayLike` is read at the place that is written, and a list begins at 1 in Luau.
local list = { 1, 2, 3 }
local like = list
local at = 1
print(like[0], like[at])
print(like[#like - 1])
print(list[1], list[at + 1], list[#list], #like)
-- Nor is there anything left here that only a list has.
local bare = list
print(bare[0], bare[at])
return nil
