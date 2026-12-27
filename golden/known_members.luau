-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Types that a conditional type takes from what its condition says, where the Luau goes by them.
local function taken(from)
	return from.value
end
local function deep(from, value)
	return value
end
local function first(from, value)
	return value
end
local function key(from, by)
	return from[by]
end
local function spread(from, value)
	return value
end
local Box
do
	Box = setmetatable({}, {
		__tostring = function()
			return "Box"
		end,
	})
	Box.__index = Box
	function Box.new(...)
		local self = setmetatable({}, Box)
		return self:constructor(...) or self
	end
	function Box:constructor(held)
		self.held = held
	end
	function Box:at(by)
		return self.held[by]
	end
end
local function use()
	local text = taken({
		value = "a",
	})
	print(text .. "b", #text)
	local list = deep({
		value = {
			list = { 1, 2 },
		},
	}, { 3, 4, 5 })
	print(#list, list[1] + 1)
	local _value = taken({
		value = 0,
	})
	if _value ~= 0 and _value == _value and _value then
		print("zero is true")
	end
	print(first({
		list = { {
			name = "x",
		} },
	}, "name") .. "!")
	local known = key({
		a = 0,
		b = "b",
	}, "a")
	print(if known ~= 0 and known == known and known then "some" else "none", known + 1)
	for _, n in spread({
		value = { 1 },
	}, { 6, 7 }) do
		print(n)
	end
	local box = Box.new({
		a = "text",
		b = { 1 },
	})
	print(box:at("a") .. "!", #box:at("b"))
end
return {
	taken = taken,
	deep = deep,
	first = first,
	key = key,
	spread = spread,
	use = use,
	Box = Box,
}
