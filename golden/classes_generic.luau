-- Compiled with roblox-ts v3.0.0
local Stack
do
	Stack = setmetatable({}, {
		__tostring = function()
			return "Stack"
		end,
	})
	Stack.__index = Stack
	function Stack.new(...)
		local self = setmetatable({}, Stack)
		return self:constructor(...) or self
	end
	function Stack:constructor(first)
		self.items = {}
		if first ~= nil then
			local _items = self.items
			local _first = first
			table.insert(_items, _first)
		end
	end
	function Stack:push(item)
		local _items = self.items
		local _item = item
		table.insert(_items, _item)
		return self
	end
	function Stack:peek()
		return self.items[#self.items]
	end
	function Stack:map(fn)
		local out = Stack.new()
		for _, item in self.items do
			out:push(fn(item))
		end
		return out
	end
end
local names = Stack.new("a"):push("b")
local _value = names:peek()
if _value ~= "" and _value then
	print(names:peek())
end
local sizes = names:map(function(n)
	return #n
end)
local _value_1 = sizes:peek()
if _value_1 ~= 0 and _value_1 == _value_1 and _value_1 then
	print(sizes:peek())
end
local Pair
do
	local super = Stack
	Pair = setmetatable({}, {
		__tostring = function()
			return "Pair"
		end,
		__index = super,
	})
	Pair.__index = Pair
	function Pair.new(...)
		local self = setmetatable({}, Pair)
		return self:constructor(...) or self
	end
	function Pair:constructor(a, b)
		super.constructor(self, a)
		self.a = a
		self.b = b
	end
	function Pair:swap()
		return Pair.new(self.b, self.a)
	end
end
local pair = Pair.new(1, "x"):push("y"):swap()
print(pair.a, pair.b, pair:peek())
local Square
do
	Square = setmetatable({}, {
		__tostring = function()
			return "Square"
		end,
	})
	Square.__index = Square
	function Square.new(...)
		local self = setmetatable({}, Square)
		return self:constructor(...) or self
	end
	function Square:constructor(side)
		self.side = side
	end
	function Square:area()
		return self.side * self.side
	end
end
local function total(all)
	local sum = 0
	for _, s in all do
		sum += s:area()
	end
	return sum
end
local square = Square.new(2)
local _value_2 = square.extra
if _value_2 ~= "" and _value_2 then
	print(square.extra)
end
print(total({ square, {
	area = function()
		return 3
	end,
} }))
local function build(ctor, n)
	return ctor.new(n)
end
print(build(Square, 3):area())
local Overloaded
do
	Overloaded = setmetatable({}, {
		__tostring = function()
			return "Overloaded"
		end,
	})
	Overloaded.__index = Overloaded
	function Overloaded.new(...)
		local self = setmetatable({}, Overloaded)
		return self:constructor(...) or self
	end
	function Overloaded:constructor(value, twice)
		self.value = value
		if twice then
			print("twice")
		end
	end
	function Overloaded:get(extra)
		return if extra == nil then "none" else extra
	end
end
print(Overloaded.new("a"):get(), Overloaded.new(1, true):get(2) + 1)
return nil
