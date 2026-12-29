-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The value of a field means what the class sees outside, also where its constructor has a parameter or a variable of that name.
local speed = 42
local wide = {
	size = 5,
}
local list = { 1, 2, 3 }
local scale = function(by)
	return by * 100
end
local word = "outside"
local turns = 0
local spin = function()
	turns += 1
	return turns
end
print(speed, wide.size, #list, scale(1), word, spin())
local Car
do
	Car = setmetatable({}, {
		__tostring = function()
			return "Car"
		end,
	})
	Car.__index = Car
	function Car.new(...)
		local self = setmetatable({}, Car)
		return self:constructor(...) or self
	end
	function Car:constructor(speed_1)
		self.top = speed
		self.later = function()
			return speed
		end
		self.held = {
			speed = speed,
			other = speed + 1,
		}
		print("given", speed_1)
		speed_1 += 1
		print("more", speed_1, (function()
			return speed_1
		end)())
	end
end
local Kept
do
	Kept = setmetatable({}, {
		__tostring = function()
			return "Kept"
		end,
	})
	Kept.__index = Kept
	function Kept.new(...)
		local self = setmetatable({}, Kept)
		return self:constructor(...) or self
	end
	function Kept:constructor(speed_2)
		self.speed = speed_2
		self.top = speed
		print("kept", speed_2, self.speed)
	end
end
local Pattern
do
	Pattern = setmetatable({}, {
		__tostring = function()
			return "Pattern"
		end,
	})
	Pattern.__index = Pattern
	function Pattern.new(...)
		local self = setmetatable({}, Pattern)
		return self:constructor(...) or self
	end
	function Pattern:constructor(_param, ...)
		self.size = wide.size
		self.first = list[1]
		self.rest = #list
		local wide_1 = _param.size
		local list_1 = _param.list
		if list_1 == nil then
			list_1 = 8
		end
		local speed = { ... }
		print("pattern", wide_1, list_1, #speed)
	end
end
local Short
do
	Short = setmetatable({}, {
		__tostring = function()
			return "Short"
		end,
	})
	Short.__index = Short
	function Short.new(...)
		local self = setmetatable({}, Short)
		return self:constructor(...) or self
	end
	function Short:constructor(_param, _param_1)
		self.first = list[1]
		self.word = word
		local list_2 = _param.list
		local word_1 = _param.word
		local scale = _param_1[1]
		print("short", list_2, word_1, scale)
	end
end
local Rest
do
	Rest = setmetatable({}, {
		__tostring = function()
			return "Rest"
		end,
	})
	Rest.__index = Rest
	function Rest.new(...)
		local self = setmetatable({}, Rest)
		return self:constructor(...) or self
	end
	function Rest:constructor(...)
		local list_3 = { ... }
		self.count = #list
		print("rest", table.concat(list_3, ","))
	end
end
local Calls
do
	Calls = setmetatable({}, {
		__tostring = function()
			return "Calls"
		end,
	})
	Calls.__index = Calls
	function Calls.new(...)
		local self = setmetatable({}, Calls)
		return self:constructor(...) or self
	end
	function Calls:constructor(scale_1, spin_1, last)
		if spin_1 == nil then
			spin_1 = scale_1 + 1
		end
		if last == nil then
			last = function()
				return scale_1
			end
		end
		self.spin = spin_1
		self.made = scale(2)
		self.turn = spin()
		print("calls", scale_1, spin_1, last())
	end
end
local Key
do
	Key = setmetatable({}, {
		__tostring = function()
			return "Key"
		end,
	})
	Key.__index = Key
	function Key.new(...)
		local self = setmetatable({}, Key)
		return self:constructor(...) or self
	end
	function Key:constructor(word_2)
		self[word] = 1
		print("key", word_2)
	end
end
-- What the value of a field declares itself is not outside.
local Inside
do
	Inside = setmetatable({}, {
		__tostring = function()
			return "Inside"
		end,
	})
	Inside.__index = Inside
	function Inside.new(...)
		local self = setmetatable({}, Inside)
		return self:constructor(...) or self
	end
	function Inside:constructor(speed)
		self.act = function(speed)
			return speed * 2
		end
		self.name = "speed"
		self.at = ({
			speed = 1,
		}).speed
		print("inside", speed)
	end
end
-- A class in the constructor of another, both with the parameter.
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
	function Outer:constructor(speed_3)
		self.top = speed
		local Inner
		do
			Inner = setmetatable({}, {
				__tostring = function()
					return "Inner"
				end,
			})
			Inner.__index = Inner
			function Inner.new(...)
				local self = setmetatable({}, Inner)
				return self:constructor(...) or self
			end
			function Inner:constructor(speed_4)
				self.top = speed_3
				print("inner", speed_4)
			end
		end
		self.made = Inner.new(speed_3 + 1).top
	end
end
-- Above `super(…)` the constructor of a class that extends another has variables too.
local Base
do
	Base = setmetatable({}, {
		__tostring = function()
			return "Base"
		end,
	})
	Base.__index = Base
	function Base.new(...)
		local self = setmetatable({}, Base)
		return self:constructor(...) or self
	end
	function Base:constructor(given)
		self.given = given
	end
end
local Derived
do
	local super = Base
	Derived = setmetatable({}, {
		__tostring = function()
			return "Derived"
		end,
		__index = super,
	})
	Derived.__index = Derived
	function Derived.new(...)
		local self = setmetatable({}, Derived)
		return self:constructor(...) or self
	end
	function Derived:constructor(wide)
		local speed_5 = wide + 1
		local word_3 = ({
			word = "inner",
		}).word
		local function scale_2(by)
			return by + 1
		end
		super.constructor(self, scale_2(speed_5))
		self.top = speed
		self.text = word
		self.big = scale(3)
		self.count = #list
		local list = "below"
		print("derived", speed_5, word_3, list, self.given)
	end
end
local Below
do
	local super = Base
	Below = setmetatable({}, {
		__tostring = function()
			return "Below"
		end,
		__index = super,
	})
	Below.__index = Below
	function Below.new(...)
		local self = setmetatable({}, Below)
		return self:constructor(...) or self
	end
	function Below:constructor()
		local speed_6
		local read = function()
			return speed_6
		end
		super.constructor(self, 1)
		self.top = speed
		speed_6 = 6
		print("below", read())
	end
end
local Named
do
	local super = Base
	Named = setmetatable({}, {
		__tostring = function()
			return "Named"
		end,
		__index = super,
	})
	Named.__index = Named
	function Named.new(...)
		local self = setmetatable({}, Named)
		return self:constructor(...) or self
	end
	function Named:constructor()
		local Car_2
		do
			Car_2 = setmetatable({}, {
				__tostring = function()
					return "Car"
				end,
			})
			Car_2.__index = Car_2
			function Car_2.new(...)
				local self = setmetatable({}, Car_2)
				return self:constructor(...) or self
			end
			function Car_2:constructor()
				self.size = 1
			end
		end
		super.constructor(self, Car_2.new().size)
		self.made = Car
		print("named", tostring(Car_2) ~= "Car_1")
	end
end
local function cars()
	local car = Car.new(11)
	print(car.top, car.later(), car.held.speed, car.held.other)
	local kept = Kept.new(12)
	print(kept.top, kept.speed)
end
local function patterns()
	local pattern = Pattern.new({
		size = 7,
	}, 1, 2)
	print(pattern.size, pattern.first, pattern.rest)
	local short = Short.new({
		list = 9,
		word = "given",
	}, { 4 })
	print(short.first, short.word)
	print(Rest.new("a", "b").count)
end
local function others()
	local calls = Calls.new(5)
	print(calls.made, calls.spin, calls.turn > 1)
	print(Key.new("given").outside)
	local inside = Inside.new(3)
	print(inside.act(4), inside.name, inside.at)
	local outer = Outer.new(20)
	print(outer.top, outer.made)
end
local function derived()
	local made = Derived.new(30)
	print(made.top, made.text, made.big, made.count, made.given)
	print(Below.new().top)
	print(Named.new().made == Car)
end
return {
	cars = cars,
	patterns = patterns,
	others = others,
	derived = derived,
	Car = Car,
	Kept = Kept,
	Pattern = Pattern,
	Short = Short,
	Rest = Rest,
	Calls = Calls,
	Key = Key,
	Inside = Inside,
	Outer = Outer,
	Base = Base,
	Derived = Derived,
	Below = Below,
	Named = Named,
}
