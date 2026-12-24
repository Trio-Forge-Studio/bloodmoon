-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What a default adds to the type of what a pattern takes apart, and classes that look the same.
local function kept(_param)
	local settings = _param.settings
	local side = settings.side
	if side == nil then
		side = "left"
	end
	local limit = settings.limit
	if limit == nil then
		limit = "none"
	end
	local names = settings.names
	if names == nil then
		names = {}
	end
	local mark = settings.mark
	if mark == nil then
		mark = 3
	end
	local chosen = side
	local most = limit
	local marked = mark
	table.insert(names, "last")
	return `{chosen} {most} {marked} {table.concat(names, ", ")}`
end
local function changed(settings)
	local limit = settings.limit
	if limit == nil then
		limit = "none"
	end
	local mark = settings.mark
	if mark == nil then
		mark = 3
	end
	limit = `{limit}!`
	mark = mark + 1
	return `{limit} {mark}`
end
local function of_parameter(given)
	local first = given.first
	if first == nil then
		first = 1
	end
	local second = given.second
	if second == nil then
		second = "two"
	end
	local text = second
	return { first, text }
end
local function defaults()
	local one = nil
	if one == nil then
		one = "none"
	end
	local word = one
	local _binding = of_parameter({
		second = nil,
	})
	local first = _binding[1]
	local second = _binding[2]
	return { kept({
		settings = {},
	}), kept({
		settings = {
			side = "right",
			limit = 4,
			names = { "a" },
			mark = 2,
		},
	}), changed({}), changed({
		limit = 1,
		mark = 1,
	}), word, `{first} {second}` }
end
local Shape
do
	Shape = {}
	function Shape:constructor(size)
		self.size = size
	end
end
local Square
do
	local super = Shape
	Square = setmetatable({}, {
		__tostring = function()
			return "Square"
		end,
		__index = super,
	})
	Square.__index = Square
	function Square.new(...)
		local self = setmetatable({}, Square)
		return self:constructor(...) or self
	end
	function Square:constructor(...)
		super.constructor(self, ...)
	end
	function Square:area()
		return self.size * self.size
	end
end
local Circle
do
	local super = Shape
	Circle = setmetatable({}, {
		__tostring = function()
			return "Circle"
		end,
		__index = super,
	})
	Circle.__index = Circle
	function Circle.new(...)
		local self = setmetatable({}, Circle)
		return self:constructor(...) or self
	end
	function Circle:constructor(...)
		super.constructor(self, ...)
	end
	function Circle:area()
		return 3 * self.size * self.size
	end
end
local function classes()
	local shapes = { Square.new(2), Circle.new(1) }
	local which = {
		Square = Square,
		Circle = Circle,
	}
	local made = which.Square.new(3)
	local area = made:area()
	for _, shape in shapes do
		area += shape:area()
	end
	return { area, TS.instanceof(shapes[2], Circle) }
end
-- Literals that a field or a parameter starts with.
local Registry
do
	Registry = setmetatable({}, {
		__tostring = function()
			return "Registry"
		end,
	})
	Registry.__index = Registry
	function Registry.new(...)
		local self = setmetatable({}, Registry)
		return self:constructor(...) or self
	end
	function Registry:constructor()
		self.entries = { {
			id = 1,
		}, {
			name = "two",
		} }
		self.limits = {
			most = 3,
			least = 1,
		}
		self.extra = {}
		self.list = {}
	end
end
local function widened(entries, extra)
	if entries == nil then
		entries = { {
			id = 1,
		}, {
			name = "two",
		} }
	end
	if extra == nil then
		extra = {}
	end
	entries[1].name = "one"
	extra = {
		more = 1,
	}
	return `{entries[1].name} {#entries} {type(extra) == "table"}`
end
local function literals()
	local registry = Registry.new()
	registry.entries[1].name = "first"
	registry.extra = {
		more = 1,
	}
	local most = registry.limits
	local _exp = registry.entries[1].name
	local _condition = registry.entries[2].id
	if _condition == nil then
		_condition = "none"
	end
	return { _exp, _condition, most.most, #registry.list, widened() }
end
return {
	defaults = defaults,
	classes = classes,
	literals = literals,
}
