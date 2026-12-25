-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What the methods and the constructor of a class take goes both ways: when such a class is
-- asked for, and when a type parameter is found in one.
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
	function Cell:constructor(held)
		self.held = held
	end
	function Cell:set(value)
		self.held = value
	end
	function Cell:get()
		return self.held
	end
end
local function open(cell)
	return cell:get()
end
local plain = Cell.new("some")
local _value = open(plain)
print(if _value ~= "" and _value then "text" else "nothing")
local Sink
do
	Sink = setmetatable({}, {
		__tostring = function()
			return "Sink"
		end,
	})
	Sink.__index = Sink
	function Sink.new(...)
		local self = setmetatable({}, Sink)
		return self:constructor(...) or self
	end
	function Sink:constructor()
	end
	function Sink:take(value)
		self.last = value
	end
end
local function lastOf(sink)
	return sink.last
end
local Loose
do
	Loose = setmetatable({}, {
		__tostring = function()
			return "Loose"
		end,
	})
	Loose.__index = Loose
	function Loose.new(...)
		local self = setmetatable({}, Loose)
		return self:constructor(...) or self
	end
	function Loose:constructor()
	end
	function Loose:take(value)
		print(value)
	end
end
local loose = Loose.new()
loose:take(0)
loose.last = ""
local found = lastOf(loose)
print(if found ~= 0 and found == found and found ~= "" and found then "full" else "empty")
local Taker
do
	Taker = {}
	function Taker:constructor()
	end
	function Taker:first()
		return nil
	end
end
local Numbers
do
	Numbers = setmetatable({}, {
		__tostring = function()
			return "Numbers"
		end,
	})
	Numbers.__index = Numbers
	function Numbers.new(...)
		local self = setmetatable({}, Numbers)
		return self:constructor(...) or self
	end
	function Numbers:constructor()
	end
	function Numbers:first()
		return 0
	end
	function Numbers:take(value)
		print(value)
	end
end
local function firstOf(taker)
	return taker:first()
end
local first = firstOf(Numbers.new())
print(if first ~= 0 and first == first and first ~= "" and first then "some" else "none")
local Wide
do
	Wide = setmetatable({}, {
		__tostring = function()
			return "Wide"
		end,
	})
	Wide.__index = Wide
	function Wide.new(...)
		local self = setmetatable({}, Wide)
		return self:constructor(...) or self
	end
	function Wide:constructor(value)
		self.value = value
	end
end
local Narrow
do
	Narrow = setmetatable({}, {
		__tostring = function()
			return "Narrow"
		end,
	})
	Narrow.__index = Narrow
	function Narrow.new(...)
		local self = setmetatable({}, Narrow)
		return self:constructor(...) or self
	end
	function Narrow:constructor(value)
		self.value = value
	end
end
local kind = Wide
kind = Narrow
print(kind.new("a").value)
local function build(ctor, value)
	return ctor.new(value):get()
end
print(build(Cell, 5))
return nil
