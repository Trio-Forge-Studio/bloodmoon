-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A cast around a method decides whether it is one: for calls through `super`, and where it is
-- taken without being called.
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
	function Upper:twice(value)
		return value * 2
	end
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
	function Lower:twice(value)
		local plain = super.twice(value)
		local keyed = super.twice(value)
		local _maybe = super.twice
		if _maybe ~= nil then
			_maybe = _maybe(value)
		end
		local maybe = _maybe
		local own = super.twice(self, value)
		return plain + keyed + maybe + own + super.twice(self, value)
	end
end
local taken = o.m
local hidden = (o.m)
local macro = o.xs.push
local held = {
	a = o.m,
}
-- A global macro seen as another type is an ordinary function too.
print(typeIs(1, "Instance"), type(1) == "string")
print(typeIs(1), typeOf(1))
print(identity(1), type(1) == "number")
return {
	Lower = Lower,
	taken = taken,
	hidden = hidden,
	macro = macro,
	held = held,
}
