-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A class whose `toString` is a method has a `__tostring`. One that a mapped type or an intersection
-- made of methods is a property to TypeScript.
local Picked
do
	Picked = setmetatable({}, {
		__tostring = function()
			return "Picked"
		end,
	})
	Picked.__index = Picked
	function Picked.new(...)
		local self = setmetatable({}, Picked)
		return self:constructor(...) or self
	end
	function Picked:constructor()
	end
end
local FromAlias
do
	FromAlias = setmetatable({}, {
		__tostring = function()
			return "FromAlias"
		end,
	})
	FromAlias.__index = FromAlias
	function FromAlias.new(...)
		local self = setmetatable({}, FromAlias)
		return self:constructor(...) or self
	end
	function FromAlias:constructor()
	end
end
local FromBoth
do
	local super = makeBoth
	FromBoth = setmetatable({}, {
		__tostring = function()
			return "FromBoth"
		end,
		__index = super,
	})
	FromBoth.__index = FromBoth
	function FromBoth.new(...)
		local self = setmetatable({}, FromBoth)
		return self:constructor(...) or self
	end
	function FromBoth:constructor(...)
		super.constructor(self, ...)
	end
end
local FromTwice
do
	FromTwice = setmetatable({}, {
		__tostring = function()
			return "FromTwice"
		end,
	})
	FromTwice.__index = FromTwice
	function FromTwice.new(...)
		local self = setmetatable({}, FromTwice)
		return self:constructor(...) or self
	end
	function FromTwice:constructor()
	end
end
-- The same method by two ways, or in one of the two, stays one.
local FromSides
do
	FromSides = setmetatable({}, {
		__tostring = function()
			return "FromSides"
		end,
	})
	FromSides.__index = FromSides
	function FromSides.new(...)
		local self = setmetatable({}, FromSides)
		return self:constructor(...) or self
	end
	function FromSides:constructor()
	end
	function FromSides:__tostring()
		return self:toString()
	end
end
local FromOne
do
	local super = makeOne
	FromOne = setmetatable({}, {
		__tostring = function()
			return "FromOne"
		end,
		__index = super,
	})
	FromOne.__index = FromOne
	function FromOne.new(...)
		local self = setmetatable({}, FromOne)
		return self:constructor(...) or self
	end
	function FromOne:constructor(...)
		super.constructor(self, ...)
	end
	function FromOne:__tostring()
		return self:toString()
	end
end
local written = {
	toString = function(self)
		return "written"
	end,
}
local FromLiteral
do
	FromLiteral = setmetatable({}, {
		__tostring = function()
			return "FromLiteral"
		end,
	})
	FromLiteral.__index = FromLiteral
	function FromLiteral.new(...)
		local self = setmetatable({}, FromLiteral)
		return self:constructor(...) or self
	end
	function FromLiteral:constructor()
	end
	function FromLiteral:__tostring()
		return self:toString()
	end
end
local BelowLiteral
do
	local super = FromLiteral
	BelowLiteral = setmetatable({}, {
		__tostring = function()
			return "BelowLiteral"
		end,
		__index = super,
	})
	BelowLiteral.__index = BelowLiteral
	function BelowLiteral.new(...)
		local self = setmetatable({}, BelowLiteral)
		return self:constructor(...) or self
	end
	function BelowLiteral:constructor(...)
		super.constructor(self, ...)
	end
	function BelowLiteral:toString()
		return "below"
	end
	function BelowLiteral:__tostring()
		return self:toString()
	end
end
print(Picked, FromAlias, FromBoth, FromTwice, FromSides, FromOne, FromLiteral, BelowLiteral)
return nil
