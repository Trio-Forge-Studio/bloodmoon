-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The arguments of a call of the base class are only kept in variables where statements go before
-- it, unlike those of other calls.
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
	function Base:constructor(...)
		local given = { ... }
		print("new", unpack(given))
	end
	function Base:show(...)
		local given = { ... }
		print("show", unpack(given))
	end
	function Base:make(...)
		local given = { ... }
		print("make", unpack(given))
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
	function Derived:constructor(start)
		local count = start
		local more = function()
			count += 1
			return count
		end
		super.constructor(self, count, more())
		super.show(self, count, more(), count)
		super.show(self, count, `{more()}`)
		local _exp = count
		local _original = count
		count += 1
		super.show(self, _exp, _original, count)
		super.show(self, count, unpack({ more() }))
		local _fn = self.show
		local _exp_1 = count
		_fn(self, _exp_1, more())
	end
	function Derived:twice(start)
		local count = start
		local more = function()
			count *= 2
			return count
		end
		super.make(self, count, more())
		super.make(self, more(), count, more())
	end
end
Derived.new(1)
Derived:twice(3)
return nil
