-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
exports['a"b'] = 10
exports["a\\b"] = 20
exports["a\\b'\"c"] = 30
exports[""] = 40
local function increment()
	exports['a"b'] += 1
	exports["a\\b"] += 1
	exports["a\\b'\"c"] += 1
	exports[""] += 1
	return exports['a"b'] + exports["a\\b"] + exports["a\\b'\"c"] + exports[""]
end
exports.increment = increment
return exports
