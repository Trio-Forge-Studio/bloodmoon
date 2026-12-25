-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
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
exports.n3 = n3
exports.n1 = n1
exports.n2 = n2
exports.N6 = N6
exports.n7 = n7
exports.n8 = n8
exports.n9 = n9
exports.n10 = n10
exports.n11 = n11
exports.n12 = n12
return exports
