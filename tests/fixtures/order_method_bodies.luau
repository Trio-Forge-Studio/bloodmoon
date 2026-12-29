-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Methods whose type comes from their body stand in a union by what the class was given, not by which one was seen first.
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
	function Held:constructor(value)
		self.value = value
	end
	function Held:get()
		return self.value
	end
end
local early = nil
local function tell(got)
	return if got ~= 0 and got == got and got then "something" else "nothing"
end
print(tell(1), tell(0))
return {
	early = early,
}
