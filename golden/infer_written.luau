-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Methods of `super` whose `this` is written, tuples of a union, and a rest of an array's kin.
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
	function Base:constructor(n)
		self.n = n
	end
	function Base:own()
		return self.n
	end
	function Base:base()
		return self.n + 1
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
	function Derived:constructor(...)
		super.constructor(self, ...)
	end
	function Derived:f()
		return super.own(self) + super.base(self)
	end
	function Derived:g()
		return super.own(self) * super.base(self)
	end
end
local function parts(t)
	local a = t[1]
	local b = t[2]
	local c = t[3]
	local _condition = b
	if _condition == nil then
		_condition = -1
	end
	local _condition_1 = c
	if _condition_1 == nil then
		_condition_1 = -2
	end
	return { tostring(a), _condition, _condition_1 }
end
local function shown(x)
	return `<{x}>`
end
local function run()
	local d = Derived.new(3)
	local pick = shown or (function(x)
		return `{x}`
	end)
	return { d:f(), d:g(), parts({ true }), parts({ "a", 1, 2 }), pick(4) }
end
return {
	run = run,
}
