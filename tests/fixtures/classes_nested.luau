-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Classes and interfaces inside of generic functions and classes.
local function boxed(first)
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
		function Box:constructor()
			self.value = first
		end
		function Box:set(value)
			self.value = value
			Box.made += 1
			Box.last = value
			return self
		end
		function Box:copy()
			return Box.new():set(self.value)
		end
		Box.made = 0
	end
	return Box
end
local function paired(a, b)
	local Pair
	do
		Pair = setmetatable({}, {
			__tostring = function()
				return "Pair"
			end,
		})
		Pair.__index = Pair
		function Pair.new(...)
			local self = setmetatable({}, Pair)
			return self:constructor(...) or self
		end
		function Pair:constructor(two, more)
			self.two = two
			self.more = more
		end
		function Pair:swap()
			return { self.two.b, self.two.a, self.more }
		end
	end
	return Pair.new({
		a = a,
		b = b,
	}, true)
end
local Outer
do
	Outer = setmetatable({}, {
		__tostring = function()
			return "Outer"
		end,
	})
	Outer.__index = Outer
	function Outer.new(...)
		local self = setmetatable({}, Outer)
		return self:constructor(...) or self
	end
	function Outer:constructor(held)
		self.held = held
	end
	function Outer:inner()
		local held = self.held
		local _class
		do
			local Inner = setmetatable({}, {
				__tostring = function()
					return "Inner"
				end,
			})
			Inner.__index = Inner
			function Inner.new(...)
				local self = setmetatable({}, Inner)
				return self:constructor(...) or self
			end
			function Inner:constructor()
			end
			function Inner:get()
				return held
			end
			_class = Inner
		end
		return _class
	end
	function Outer:listed()
		local Node
		do
			Node = setmetatable({}, {
				__tostring = function()
					return "Node"
				end,
			})
			Node.__index = Node
			function Node.new(...)
				local self = setmetatable({}, Node)
				return self:constructor(...) or self
			end
			function Node:constructor(value)
				self.value = value
			end
		end
		local last = Node.new(self.held)
		local first = Node.new(self.held)
		first.next = last
		return first
	end
end
local NumberBox = boxed(1)
local TextBox = boxed("a")
local more = NumberBox.new():set(5):copy().value
local text = TextBox.new():set("b").value
print(more, text, NumberBox.made, TextBox.made, NumberBox.last, TextBox.last)
local Loud
do
	local super = boxed("loud")
	Loud = setmetatable({}, {
		__tostring = function()
			return "Loud"
		end,
		__index = super,
	})
	Loud.__index = Loud
	function Loud.new(...)
		local self = setmetatable({}, Loud)
		return self:constructor(...) or self
	end
	function Loud:constructor(...)
		super.constructor(self, ...)
	end
	function Loud:shout()
		return string.upper(self.value)
	end
end
print(Loud.new():shout())
local _binding = paired(1, "x"):swap()
local b = _binding[1]
local a = _binding[2]
local c = _binding[3]
print(string.upper(b), a + 1, c)
local Inner = Outer.new("deep"):inner()
print(string.upper(Inner.new():get()))
local list = Outer.new(3):listed()
print(list.value + (if list.next then list.next.value else 0))
return nil
