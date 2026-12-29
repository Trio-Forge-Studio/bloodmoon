-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
-- What roblox-ts gets wrong: exports that get lost. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_exports.json` lets differ.
-- Prints what `f` gives, or that it threw.
local function show(name, f)
	local ok, value = pcall(f)
	print(name, if ok then value else "threw")
end
local Lists = {}
do
	local _container = Lists
	local first = 1
	local left, right = pair()
	local _binding = {
		inside = 3,
	}
	_container.inside = _binding.inside
	local apart = 4
	_container.last = apart
	_container.named = ({
		named = 5,
	}).named
	local fixed = 6
	_container.fixed = fixed
	_container.last += 1
end
show("list", function()
	return Lists.first
end)
show("several values", function()
	return Lists.left
end)
show("object in a list", function()
	return Lists.inside
end)
show("taken apart before", function()
	return Lists.last
end)
show("object", function()
	return Lists.named
end)
show("const", function()
	return Lists.fixed
end)
local Inner = {}
do
	local _container = Inner
	_container.count = 1
	local limit = 9
	_container.limit = limit
end
local Outer = {}
do
	local _container = Outer
	local shown = Inner.count
	local limit = Inner.limit
	_container.limit = limit
	local whole = Inner
	_container.whole = whole
end
show("alias of a let", function()
	return Outer.shown
end)
show("alias of a const", function()
	return Outer.limit
end)
show("through its namespace", function()
	return Outer.whole.count
end)
exports.again = 1
exports.again += 1
exports.only = 1
exports.only += 1
local steady = 3
exports.steady = steady
exports.same = steady
return exports
