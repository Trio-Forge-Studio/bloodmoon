-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a class or an interface extends may ask for its own members inside a mapped type: they are known when that is read.
local size = #own.tag.x
local sizes = { #direct.tag.x, #alias.tag.x, #listed.tag.x[1], #first.tag.x, #second.tag.x }
local Parent
do
	Parent = setmetatable({}, {
		__tostring = function()
			return "Parent"
		end,
	})
	Parent.__index = Parent
	function Parent.new(...)
		local self = setmetatable({}, Parent)
		return self:constructor(...) or self
	end
	function Parent:constructor(tag)
		self.tag = tag
	end
end
local Child
do
	local super = Parent
	Child = setmetatable({}, {
		__tostring = function()
			return "Child"
		end,
		__index = super,
	})
	Child.__index = Child
	function Child.new(...)
		local self = setmetatable({}, Child)
		return self:constructor(...) or self
	end
	function Child:constructor(...)
		super.constructor(self, ...)
	end
	function Child:size()
		return #self.tag.x
	end
end
local Grown
do
	local super = Child
	Grown = setmetatable({}, {
		__tostring = function()
			return "Grown"
		end,
		__index = super,
	})
	Grown.__index = Grown
	function Grown.new(...)
		local self = setmetatable({}, Grown)
		return self:constructor(...) or self
	end
	function Grown:constructor(...)
		super.constructor(self, ...)
	end
end
local Mixed
do
	local super = Parent
	Mixed = setmetatable({}, {
		__tostring = function()
			return "Mixed"
		end,
		__index = super,
	})
	Mixed.__index = Mixed
	function Mixed.new(...)
		local self = setmetatable({}, Mixed)
		return self:constructor(...) or self
	end
	function Mixed:constructor()
		super.constructor(self, {
			x = "yes",
		})
	end
end
local all = { Child.new({
	x = "yes",
}):size(), #Grown.new({
	x = "yes",
}).tag.x, #Mixed.new().tag.x }
if Mixed.new().tag.x then
	print("yes")
end
return {
	size = size,
	sizes = sizes,
	all = all,
}
