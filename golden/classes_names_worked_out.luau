-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Names in brackets that give the class no member to ask for, beside members of the same name.
local word = "said"
local spell = function(from)
	return `{from}!`
end
local Named
do
	Named = setmetatable({}, {
		__tostring = function()
			return "Named"
		end,
	})
	Named.__index = Named
	function Named.new(...)
		local self = setmetatable({}, Named)
		return self:constructor(...) or self
	end
	function Named:constructor()
	end
	function Named:label()
		return "label"
	end
	function Named:said()
		return 1
	end
	function Named:said()
		return 2
	end
	Named[spell("said")] = function(self)
		return self:said() + 1
	end
	Named[word] = function(self, more)
		if more == nil then
			more = 5
		end
		return more
	end
end
local named = Named.new()
print(named:said())
print(named["said!"](named))
-- The class itself, asked for one of its methods in the name of another.
local Asked
do
	Asked = setmetatable({}, {
		__tostring = function()
			return "Asked"
		end,
	})
	Asked.__index = Asked
	function Asked.new(...)
		local self = setmetatable({}, Asked)
		return self:constructor(...) or self
	end
	function Asked:constructor()
	end
	function Asked:first()
		return "first"
	end
	Asked.second = function()
		return Asked:first()
	end
end
local Asking
do
	Asking = setmetatable({}, {
		__tostring = function()
			return "Asking"
		end,
	})
	Asking.__index = Asking
	function Asking.new(...)
		local self = setmetatable({}, Asking)
		return self:constructor(...) or self
	end
	function Asking:constructor()
	end
	function Asking:first()
		return "one"
	end
	Asking[Asked:first() .. "s"] = function(self)
		return Asked.second()
	end
end
print(Asking:first(), (Asking.new()):firsts())
-- A method of an object whose name reads `super` and `this` of the class around it.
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
	function Base:constructor()
	end
	function Base:word()
		return "word"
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
		self.own = "own"
	end
	function Derived:word()
		return "other"
	end
	function Derived:both()
		return {
			[super.word(self)] = 1,
			[self.own] = 2,
			[self:word()] = 3,
		}
	end
end
local both = Derived.new():both()
print(both.word, both.own, both.other)
return nil
