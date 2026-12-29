-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A method that comes back with the type parameter of its interface beside one of its own says nothing of what `T` is, in a type that
-- gets the method from the interface: TypeScript takes its own parameter for `any` there, which leaves nothing of the union.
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
	function Held:constructor(one)
		self.one = one
	end
	function Held:mix(other)
		return Held.new(other.one)
	end
	function Held:either(other)
		local _condition = other
		if _condition == nil then
			_condition = self.one
		end
		return _condition
	end
	function Held:twice()
		return self.one
	end
end
local function take(source)
	return source.one
end
local function added(full)
	local one = take(full)
	return one + take(full:mix(Held.new(3)))
end
local held = Held.new(2)
local n = take(held)
print(n + 1, added(held), take(Held.new("a")))
return nil
