-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
exports.count = 0
local function bump()
	exports.count += 1
	return exports.count
end
local step = 2
local default = "counter"
exports.bump = bump
exports.step = step
exports.default = default
return exports
