-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `f<T>` without a call.
local function same(value)
	return value
end
local function pair(a, b)
	return `{a} {b}`
end
local Box
do
	Box = setmetatable({}, {
		__tostring = function()
			return "Box"
		end,
	})
	Box.__index = Box
	function Box.new(...)
		local self = setmetatable({}, Box)
		return self:constructor(...) or self
	end
	function Box:constructor(value)
		self.value = value
		Box.made += 1
	end
	function Box:get()
		return self.value
	end
	Box.made = 0
end
local Named
do
	local super = Box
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
	function Named:constructor(...)
		super.constructor(self, ...)
	end
	function Named:name()
		return self.value
	end
end
local tools = {
	same = function(value)
		return value
	end,
	inner = {
		pair = pair,
	},
}
local many = same
local text = same
local twice = pair
local NumberBox = Box
local picked = tools.same
local deep = tools.inner.pair
local either = if NumberBox.made > 0 then same else nil
local cast = same
local list = { same, many }
local holder = {
	key = same,
	other = either or 1,
}
local function give()
	return same
end
local function take(f)
	return f(2)
end
local _ = same
local results = { text("a"), twice(1, 2), NumberBox.new(3):get() + 1, NumberBox.made, picked(4), deep("b", 5), either == nil, cast(6), list[2](7), holder.key(true), give()("c"), take(same), take(tools.same), same("d"), Box.new("e").value, Named.new("f"):name() }
local less = 1 < 2
local more = 3 > 4
local compared = { less, more }
return {
	results = results,
	compared = compared,
}
