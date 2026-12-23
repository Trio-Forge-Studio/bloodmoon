-- Compiled with roblox-ts v3.0.0-dev-d850993
local First
do
	First = setmetatable({}, {
		__tostring = function()
			return "First"
		end,
	})
	First.__index = First
	function First.new(...)
		local self = setmetatable({}, First)
		return self:constructor(...) or self
	end
	function First:constructor()
		self.x = 1
	end
end
local Second
do
	local super = First
	Second = setmetatable({}, {
		__tostring = function()
			return "Second"
		end,
		__index = super,
	})
	Second.__index = Second
	function Second.new(...)
		local self = setmetatable({}, Second)
		return self:constructor(...) or self
	end
	function Second:constructor(...)
		super.constructor(self, ...)
	end
	function Second:make()
		return Second.new()
	end
end
local Third
do
	Third = setmetatable({}, {
		__tostring = function()
			return "Third"
		end,
	})
	Third.__index = Third
	function Third.new(...)
		local self = setmetatable({}, Third)
		return self:constructor(...) or self
	end
	function Third:constructor()
		self.other = First.new()
	end
end
local Base
do
	Base = {}
	function Base:constructor()
	end
end
local make = function()
	return Third.new()
end
return {
	First = First,
	Renamed = Second,
	default = Third,
	Base = Base,
	make = make,
}
