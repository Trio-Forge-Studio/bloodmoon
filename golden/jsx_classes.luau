-- Compiled with roblox-ts v3.0.0
local Base
do
	Base = setmetatable({}, {
		__tostring = function()
			return "Base"
		end,
	})
	Base.__index = Base
	function Base.new(...)
		local self = setmetatable({}, Base)
		return self:constructor(...) or self
	end
	function Base:constructor(props)
		self.props = props
	end
	function Base:render()
		return nil
	end
end
local Counter
do
	local super = Base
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
		self.count = 0
	end
	function Counter:render()
		return React.createElement("frame", {
			size = self.props.size + self.count,
		}, self:row())
	end
	function Counter:row()
		local _attributes = {
			key = "next",
		}
		for _k, _v in self.props do
			_attributes[_k] = _v
		end
		local _original = self.count
		self.count += 1
		_attributes.size = _original
		return React.createElement(Counter, _attributes)
	end
end
local Generic
do
	local super = Base
	Generic = setmetatable({}, {
		__tostring = function()
			return "Generic"
		end,
		__index = super,
	})
	Generic.__index = Generic
	function Generic.new(...)
		local self = setmetatable({}, Generic)
		return self:constructor(...) or self
	end
	function Generic:constructor(...)
		super.constructor(self, ...)
	end
	function Generic:render()
		local _binding = self.props
		local item = _binding.item
		local show = _binding.show
		return React.createElement(React.Fragment, nil, show(item))
	end
end
local counter = React.createElement(Counter, {
	size = 1,
	title = "a",
})
local generic = React.createElement(Generic, {
	item = 1,
	show = function(n)
		return React.createElement("frame", {
			size = n + 1,
		})
	end,
})
local parts = {
	Counter = Counter,
	Generic = Generic,
}
local member = React.createElement(parts.Counter, {
	size = 2,
})
local function App(_param)
	local size = _param.size
	local title = _param.title
	if title == nil then
		title = "none"
	end
	return React.createElement(Counter, {
		size = size,
		title = title,
	})
end
local Arrow = function(props)
	local _attributes = table.clone(props)
	setmetatable(_attributes, nil)
	return React.createElement(App, _attributes)
end
return {
	App = App,
	counter = counter,
	generic = generic,
	parts = parts,
	member = member,
	Arrow = Arrow,
}
