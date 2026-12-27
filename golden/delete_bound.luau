-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a type parameter is bounded by says whether `delete` may take it away.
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
	function Held:constructor(value, other)
		self.value = value
		self.other = other
	end
	function Held:drop()
		self.value = nil
		self.other = nil
	end
end
local held = Held.new("a", "b")
print(held.value, held.other)
held:drop()
print(held.value, held.other)
local both = {
	a = 1,
}
both.a = nil
print(both.a)
return nil
