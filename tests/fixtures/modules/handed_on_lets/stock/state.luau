-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
exports.count = 0
exports.size = 5
local function add()
	exports.count += 1
	return exports.count
end
exports.default = 1
local function double()
	local _exp = exports
	_exp.default *= 2
end
exports.add = add
exports.double = double
return exports
