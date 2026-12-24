-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Members named by an index signature for a pattern, and by renaming keys to one.
local function flatten(maps)
	local out = {}
	for name, map in pairs(maps) do
		for key, value in pairs(map) do
			out[`{name}/{key}`] = value + 1
		end
	end
	return out
end
local function read(scores, name)
	local first = scores["a/b"]
	return { first, scores["a/c"], scores[`{name}/d`] + 1 }
end
local some = {}
local both = { some["x/y"], some["w/z"] }
return {
	flatten = flatten,
	read = read,
	both = both,
}
