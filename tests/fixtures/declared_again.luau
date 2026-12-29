-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Fields that a class declares again without a value, where TypeScript does not mind.
local K = "k"
local N = 5
local E = {
	X = "x",
}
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
		self[S] = 1
		self[K] = 2
		self[N] = 3
		self[E.X] = 4
		self.plain = 5
		self.plenty = 6
		self.loose = 7
	end
end
-- A name that has to be looked up is never said to overwrite.
local Again
do
	local super = Named
	Again = setmetatable({}, {
		__tostring = function()
			return "Again"
		end,
		__index = super,
	})
	Again.__index = Again
	function Again.new(...)
		local self = setmetatable({}, Again)
		return self:constructor(...) or self
	end
	function Again:constructor(...)
		super.constructor(self, ...)
	end
	function Again:sum()
		return self[S] + self[K] + self[N] + self[E.X] + self.plain
	end
end
local again = Again.new()
print(again:sum())
again[S] = 10
again[K] = 20
print(again[S], again.k, again:sum())
-- A field that the constructor sets, also to nothing.
local Emptied
do
	local super = Named
	Emptied = setmetatable({}, {
		__tostring = function()
			return "Emptied"
		end,
		__index = super,
	})
	Emptied.__index = Emptied
	function Emptied.new(...)
		local self = setmetatable({}, Emptied)
		return self:constructor(...) or self
	end
	function Emptied:constructor(empty)
		super.constructor(self)
		self.plain = 8
		self.plenty = nil
		if empty then
			self.loose = nil
		else
			self.loose = 9
		end
	end
end
local emptied = Emptied.new(true)
print(emptied.plain, emptied.plenty, emptied.loose, Emptied.new(false).loose)
-- A class without a name, and one that a second class declares again.
local _class
do
	local super = Again
	_class = setmetatable({}, {
		__tostring = function()
			return "Anonymous"
		end,
		__index = super,
	})
	_class.__index = _class
	function _class.new(...)
		local self = setmetatable({}, _class)
		return self:constructor(...) or self
	end
	function _class:constructor()
		super.constructor(self)
		self[K] = 30
	end
end
local Third = _class
print(Third.new():sum())
return nil
