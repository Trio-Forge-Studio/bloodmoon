-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Types that grow each time one looks inside them.
local function create(value)
	local child = {
		read = function()
			return value
		end,
	}
	return {
		left = child,
		right = child,
		next = function()
			return create({ value })
		end,
	}
end
local made = create(1)
made = create(2)
local deep = made.next().next()
print(deep.left.read()[1][1])
local function chain(value)
	return {
		get = function()
			return value
		end,
		same = function()
			return chain(value)
		end,
		wrap = function(more)
			return chain({
				value = value,
				more = more,
			})
		end,
	}
end
local chained = chain("x").same().wrap(2).same()
print(chained.get().value, chained.wrap(3).get().value.more)
local Cell
do
	Cell = setmetatable({}, {
		__tostring = function()
			return "Cell"
		end,
	})
	Cell.__index = Cell
	function Cell.new(...)
		local self = setmetatable({}, Cell)
		return self:constructor(...) or self
	end
	function Cell:constructor(value)
		self.value = value
	end
	function Cell:map(f)
		return Cell.new(f(self.value))
	end
	function Cell:pair()
		return Cell.new({ self.value, self.value })
	end
end
print(Cell.new(1):map(function(v)
	return `{v}`
end):pair():pair().value[1][2])
local list = {}
local other = {}
list = other
print(#list)
local function first(grow)
	return grow.value
end
local grown = {
	value = 1,
	next = {
		value = { 2 },
		next = {
			value = { { 3 } },
		},
	},
}
print(first(grown), first(grown.next)[1], grown.next.next.value[1][1])
return nil
