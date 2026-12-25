-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Functions whose assigned properties are named by a constant, a member of an enum or a unique
-- symbol. As with other such properties, none of it runs: Luau cannot index a function.
local NAME = "size"
local PLACE = 1
local KEYS = {
	deep = "deep",
}
local Kind
do
	local _inverse = {}
	Kind = setmetatable({}, {
		__index = _inverse,
	})
	Kind.Small = 0
	_inverse[0] = "Small"
	Kind.Big = "big"
end
local function box(n)
	return n * box[NAME] + box.size + box[PLACE]
end
box[NAME] = 2
box[PLACE] = 3
box[KEYS.deep] = "d"
box[Kind.Big] = true
box[mark] = {}
local label
label = function()
	return `{label[NAME]}{label.size}`
end
label[NAME] = "s"
label.color = "red"
local function read()
	local parts = box[mark]
	table.insert(parts, box[1])
	local key = "color"
	return { #parts, box.deep, box.big, box.size + 1, label[key] }
end
local function inner(list)
	local run
	run = function()
		return #run[NAME]
	end
	run[NAME] = list
	return run
end
return {
	box = box,
	read = read,
	inner = inner,
	label = label,
}
