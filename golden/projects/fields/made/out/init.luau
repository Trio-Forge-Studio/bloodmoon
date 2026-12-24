-- Compiled with roblox-ts v3.0.0-dev-d850993
-- With a `target` below ES2022 the constructor sets the fields, after the parameter properties.
local Bag
do
	Bag = setmetatable({}, {
		__tostring = function()
			return "Bag"
		end,
	})
	Bag.__index = Bag
	function Bag.new(...)
		local self = setmetatable({}, Bag)
		return self:constructor(...) or self
	end
	function Bag:constructor(held)
		self.held = held
		self.length = #self.held
		self.first = function()
			return self.held[1]
		end
	end
	function Bag:size()
		return self.length
	end
end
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
	function Base:constructor(value)
		self.other = 1
		self.value = value
	end
end
local Derived
do
	local super = Base
	Derived = setmetatable({}, {
		__tostring = function()
			return "Derived"
		end,
		__index = super,
	})
	Derived.__index = Derived
	function Derived.new(...)
		local self = setmetatable({}, Derived)
		return self:constructor(...) or self
	end
	function Derived:constructor(value)
		super.constructor(self, value)
		self.other = 2
	end
end
local Early
do
	local super = Base
	Early = setmetatable({}, {
		__tostring = function()
			return "Early"
		end,
		__index = super,
	})
	Early.__index = Early
	function Early.new(...)
		local self = setmetatable({}, Early)
		return self:constructor(...) or self
	end
	function Early:constructor(...)
		super.constructor(self, ...)
		self.seen = self.other
		self.other = 3
	end
end
local outer = 1
local Uses
do
	Uses = setmetatable({}, {
		__tostring = function()
			return "Uses"
		end,
	})
	Uses.__index = Uses
	function Uses.new(...)
		local self = setmetatable({}, Uses)
		return self:constructor(...) or self
	end
	function Uses:constructor(z)
		self.z = z
		local _exp = { 1 }
		local _arg0 = function(outer)
			return outer + 1
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		self.inner = _newValue
	end
end
print(Bag.new({ 1 }):size(), Derived.new("a").other, Early.new().seen, Uses.new(1).inner, outer)
return {
	Bag = Bag,
	Derived = Derived,
}
