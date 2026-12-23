-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Members under names of every kind, and the odd corners of a class body.
local key = "k1"
local at = 3
local Quoted
do
	Quoted = setmetatable({}, {
		__tostring = function()
			return "Quoted"
		end,
	})
	Quoted.__index = Quoted
	function Quoted.new(...)
		local self = setmetatable({}, Quoted)
		return self:constructor(...) or self
	end
	function Quoted:constructor(start)
		self.made = start + 1
	end
end
print(Quoted.new(1).made)
local Keys
do
	Keys = setmetatable({}, {
		__tostring = function()
			return "Keys"
		end,
	})
	Keys.__index = Keys
	function Keys.new(...)
		local self = setmetatable({}, Keys)
		return self:constructor(...) or self
	end
	function Keys:constructor()
		self[key] = 1
		self[0] = "zero"
		self["a b"] = true
		self[at] = "three"
		self[`t`] = 5
	end
	Keys["m" .. "n"] = function(self)
		return 1
	end
	Keys["do it"] = function(self, x)
		return x + self[key]
	end
	Keys[at + 1] = function(self)
		return self[0]
	end
	Keys["function"] = function(self)
		return self["end"]
	end
	function Keys:finish()
		return self["a b"]
	end
	Keys["end"] = 4
end
local keys = Keys.new()
print(keys[key], keys[0], keys["a b"], keys[at], keys.t)
print(keys["do it"](keys, 2), keys:finish(), Keys["end"], Keys["function"](Keys))
local Words
do
	Words = setmetatable({}, {
		__tostring = function()
			return "Words"
		end,
	})
	Words.__index = Words
	function Words.new(...)
		local self = setmetatable({}, Words)
		return self:constructor(...) or self
	end
	function Words:constructor()
		self.readonly = 2
		self.public = 3
	end
	function Words:get()
		return self.readonly
	end
	function Words:set(x)
		self.public = x
	end
	function Words:declare()
		return Words.static + Words.async
	end
	Words.static = 1
	Words.async = 4
end
local words = Words.new()
words:set(9)
print(words:get(), words.public, words:declare())
local Order
do
	Order = setmetatable({}, {
		__tostring = function()
			return "Order"
		end,
	})
	Order.__index = Order
	function Order.new(...)
		local self = setmetatable({}, Order)
		return self:constructor(...) or self
	end
	function Order:constructor(b, c)
		if b == nil then
			b = "b"
		end
		if c == nil then
			c = `{b}!`
		end
		self.b = b
		self.c = c
		self.a = Order:note("a")
		self.d = self.a .. self.a
		Order:note("body")
	end
	function Order:note(text)
		self.log = `{self.log}{text} `
		return text
	end
	Order.log = ""
	Order.first = Order:note("first")
	do
		Order:note("block")
		local inner = function()
			return Order.log
		end
		print(inner())
	end
	Order.second = Order:note("second")
end
local order = Order.new()
print(order.a, order.b, order.c, order.d, Order.log)
local Chain
do
	Chain = setmetatable({}, {
		__tostring = function()
			return "Chain"
		end,
	})
	Chain.__index = Chain
	function Chain.new(...)
		local self = setmetatable({}, Chain)
		return self:constructor(...) or self
	end
	function Chain:constructor()
		self.parts = ""
		self.copy = function()
			return self
		end
	end
	function Chain:add(x)
		self.parts = `{self.parts}-{x}`
		return self
	end
	function Chain:same(x)
		return x == self.parts
	end
	function Chain:done()
		return if self:same(self.parts) then self.parts else ""
	end
end
local Longer
do
	local super = Chain
	Longer = setmetatable({}, {
		__tostring = function()
			return "Longer"
		end,
		__index = super,
	})
	Longer.__index = Longer
	function Longer.new(...)
		local self = setmetatable({}, Longer)
		return self:constructor(...) or self
	end
	function Longer:constructor(...)
		super.constructor(self, ...)
	end
	function Longer:twice(x)
		return self:add(x):add(x)
	end
end
print(Longer.new():add("a"):twice("b").copy():add("c"):done())
local Upper
do
	Upper = setmetatable({}, {
		__tostring = function()
			return "Upper"
		end,
	})
	Upper.__index = Upper
	function Upper.new(...)
		local self = setmetatable({}, Upper)
		return self:constructor(...) or self
	end
	function Upper:constructor()
	end
	function Upper:sum(value)
		return self.base + value
	end
	function Upper:twice(value)
		return value * 2
	end
	Upper.step = function(value)
		return value + 1
	end
	Upper.base = 10
end
local Lower
do
	local super = Upper
	Lower = setmetatable({}, {
		__tostring = function()
			return "Lower"
		end,
		__index = super,
	})
	Lower.__index = Lower
	function Lower.new(...)
		local self = setmetatable({}, Lower)
		return self:constructor(...) or self
	end
	function Lower:constructor(...)
		super.constructor(self, ...)
	end
	function Lower:check()
		return super.step(1) + super.step(2) + super.step(3) + super.sum(self, 4) + super.sum(self, 5)
	end
	function Lower.alone()
		return super.step(1)
	end
	function Lower:twice(value)
		return super.twice(self, value) + super.twice(self, value)
	end
	Lower.base = 20
end
print(Lower:check(), Lower.alone(), Lower.new():twice(4))
print(words:get(), words.get(words))
return nil
