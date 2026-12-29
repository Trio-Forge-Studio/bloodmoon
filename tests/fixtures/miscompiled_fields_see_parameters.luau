-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The value of a field is worked out inside the constructor in Luau, so a parameter hides what has its name outside.
local speed = 42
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
		print("given:", speed_1)
	end
end
local car = Car.new(11)
print("top:", car.top)
print("later:", car.later())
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
	end
end
local kept = Kept.new(12)
print("a parameter that is a field:", kept.top, kept.speed)
local Other
do
	Other = setmetatable({}, {
		__tostring = function()
			return "Other"
		end,
	})
	Other.__index = Other
	function Other.new(...)
		local self = setmetatable({}, Other)
		return self:constructor(...) or self
	end
	function Other:constructor(other)
		self.other = other
		self.top = speed
	end
end
print("another name:", Other.new(13).top)
return nil
