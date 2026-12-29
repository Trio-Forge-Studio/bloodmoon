-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `constructor(private speed: number)` sets `this.speed` before the fields, so a method that a field calls finds it. In JavaScript the
-- fields come first.
local count = 0
local step = function()
	count += 1
	return count
end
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
	function Car:constructor(speed, number)
		if number == nil then
			number = step()
		end
		self.speed = speed
		self.number = number
		self.top = self:compute()
		self.made = step()
	end
	function Car:compute()
		return if self.speed == nil then "nothing" else `speed {self.speed}`
	end
end
print(Car.new(11).top)
-- Then what the parameters start with stays before the fields too.
local second = Car.new(12)
print(second.number, second.made)
local Late
do
	Late = setmetatable({}, {
		__tostring = function()
			return "Late"
		end,
	})
	Late.__index = Late
	function Late.new(...)
		local self = setmetatable({}, Late)
		return self:constructor(...) or self
	end
	function Late:constructor(speed)
		self.speed = speed
		self.read = function()
			return self.speed
		end
	end
end
print(Late.new(13).read())
return nil
