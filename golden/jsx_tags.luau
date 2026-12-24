-- Compiled with roblox-ts v3.0.0-dev-d850993
local Tag = if big then "frame" else "image"
local either = React.createElement(Tag, {
	size = 1,
})
local Mixed = if big then "frame" else function(props)
	return React.createElement("image", {
		size = props.size,
	})
end
local mixed = React.createElement(Mixed, {
	size = 2,
})
local function Two(_param)
	local children = _param.children
	return React.createElement("frame", nil, children[2])
end
local two = (React.createElement(Two, nil, React.createElement("frame"), React.createElement("image")))
local Counter
do
	local super = React.Component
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
		self.state = {
			count = self.props.start,
		}
	end
	function Counter:render()
		return React.createElement("frame", {
			size = self.state.count,
		}, self.props.children)
	end
end
local Plain
do
	local super = React.Component
	Plain = setmetatable({}, {
		__tostring = function()
			return "Plain"
		end,
		__index = super,
	})
	Plain.__index = Plain
	function Plain.new(...)
		local self = setmetatable({}, Plain)
		return self:constructor(...) or self
	end
	function Plain:constructor(...)
		super.constructor(self, ...)
	end
	function Plain:render()
		return nil
	end
end
local counter = React.createElement(Counter, {
	start = 3,
}, React.createElement(Plain, {
	key = "a",
}))
return {
	either = either,
	mixed = mixed,
	two = two,
	counter = counter,
	Counter = Counter,
	Plain = Plain,
	Two = Two,
}
