-- Compiled with roblox-ts v3.0.0-dev-d850993
-- With `strictBindCallApply`, `noImplicitThis` and `strictBuiltinIteratorReturn` off.
local last = "any"
-- `this` has the type a function asks for all the same.
local counter = {
	count = 0,
	step = function(self)
		self.count += 1
		return self.count
	end,
}
print(counter:step(), counter:step())
local Held
do
	Held = setmetatable({}, {
		__tostring = function()
			return "Held"
		end,
	})
	Held.__index = Held
	function Held.new(...)
		local self = setmetatable({}, Held)
		return self:constructor(...) or self
	end
	function Held:constructor()
		self.value = 5
	end
	function Held:read()
		local inner = function()
			return self.value
		end
		return inner()
	end
end
print(Held.new():read())
return {
	last = last,
	counter = counter,
}
