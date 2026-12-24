-- Compiled with roblox-ts v3.0.0-dev-d850993
local stock = {
	a = 1,
	b = "two",
}
local Thing
do
	Thing = setmetatable({}, {
		__tostring = function()
			return "Thing"
		end,
	})
	Thing.__index = Thing
	function Thing.new(...)
		local self = setmetatable({}, Thing)
		return self:constructor(...) or self
	end
	function Thing:constructor(value)
		self.value = value
	end
end
return {
	stock = stock,
	Thing = Thing,
}
