-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The interface has a type parameter that the class it merges with does not name.
local Parts
do
	Parts = setmetatable({}, {
		__tostring = function()
			return "Parts"
		end,
	})
	Parts.__index = Parts
	function Parts.new(...)
		local self = setmetatable({}, Parts)
		return self:constructor(...) or self
	end
	function Parts:constructor(props, state)
		self.props = props
		self.state = state
	end
	function Parts:set(name, value)
		self.state[name] = value
	end
end
local Counter
do
	local super = Parts
	Counter = setmetatable({}, {
		__tostring = function()
			return "Counter"
		end,
		__index = super,
	})
	Counter.__index = Counter
	function Counter.new(...)
		local self = setmetatable({}, Counter)
		return self:constructor(...) or self
	end
	function Counter:constructor(...)
		super.constructor(self, ...)
	end
	function Counter:add()
		self:set("count", self.state.count + self.props.step)
		return self.state.count
	end
end
local function counted()
	local counter = Counter.new({
		step = 2,
	}, {
		count = 1,
	})
	counter:add()
	return counter:add()
end
return {
	counted = counted,
}
