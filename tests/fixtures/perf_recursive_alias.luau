-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A value whose type leads back to itself, given to variables that have none.
local function first(tree)
	local at = tree
	local held = {
		item = tree,
	}
	local all = { tree, "end" }
	while type(at) == "table" and #all > 1 do
		at = all[2]
	end
	return at, held.item
end
return {
	first = first,
}
