-- Compiled with roblox-ts v3.0.0-dev-d850993
local n1 = {}
local n2 = function(a, ...)
	local b = { ... }
	return nil
end
local n3 = {
	['k-'] = 1,
	["l-"] = 2,
	m = 3,
	[0x10] = 4,
	["é"] = 5,
	['o-'] = 7,
}
local n4 = {}
local n5 = {}
local function n6(a, b)
	if a == nil then
		a = {}
	end
	if b == nil then
		b = 'x'
	end
	return a
end
local function n7(a)
	return nil
end
local N8
do
	N8 = setmetatable({}, {
		__tostring = function()
			return "N8"
		end,
	})
	N8.__index = N8
	function N8.new(...)
		local self = setmetatable({}, N8)
		return self:constructor(...) or self
	end
	function N8:constructor()
		self.a = {}
		self['b-'] = 'x'
		self.f = function(x)
			return 'y'
		end
	end
	function N8:m(x)
		return x
	end
	N8['s-'] = 1
end
local n10 = nil
local n11 = ({}).a
local n12 = { {} }
local n13 = function(a, b)
	return a
end
local n14 = function(self, a)
	return self
end
return {
	n6 = n6,
	n7 = n7,
	n1 = n1,
	n2 = n2,
	n3 = n3,
	n4 = n4,
	n5 = n5,
	N8 = N8,
	n10 = n10,
	n11 = n11,
	n12 = n12,
	n13 = n13,
	n14 = n14,
}
