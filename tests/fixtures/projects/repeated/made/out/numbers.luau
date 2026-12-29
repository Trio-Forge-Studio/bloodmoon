-- Compiled with roblox-ts v3.0.0-dev-d850993
local n1 = {}
local n2 = function(a, b)
	if b == nil then
		b = 0x10
	end
	return 'é'
end
local function n3(a, b)
	return 'é'
end
local N6
do
	N6 = setmetatable({}, {
		__tostring = function()
			return "N6"
		end,
	})
	N6.__index = N6
	function N6.new(...)
		local self = setmetatable({}, N6)
		return self:constructor(...) or self
	end
	function N6:constructor()
	end
	function N6:m()
		return {}
	end
end
local n7 = {}
local n8 = -0x10
local n9 = 0x10
local n10 = {
	a = -0x10,
	b = '\x41',
}
local n11 = '\x00' .. ""
local n12 = '\0'
return {
	n3 = n3,
	n1 = n1,
	n2 = n2,
	N6 = N6,
	n7 = n7,
	n8 = n8,
	n9 = n9,
	n10 = n10,
	n11 = n11,
	n12 = n12,
}
