-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
-- The whole of the package.
local _counter = TS.import(script, script, "shared", "counter")
local Counter = _counter.default
local step = _counter.step
local shapes = TS.import(script, script, "shared", "shapes")
local Maid = TS.import(script, TS.getModule(script, "@rbxts", "maid").Maid).default
TS.import(script, script, "shared", "effects")
for _k, _v in TS.import(script, script, "shared", "shapes") or {} do
	exports[_k] = _v
end
exports.forms = TS.import(script, script, "shared", "shapes")
exports.size = TS.import(script, script, "shared", "shapes").area
-- Makes a counter that starts at `from`.
local function start(from)
	if from == nil then
		from = 0
	end
	return Counter.new(from)
end
local hidden = 1
local round = shapes.circle(2)
local cleaner = Maid.new()
local labels = {}
local measure = function(shape)
	return shapes.area(shape) + hidden
end
local default = shapes
exports.start = start
exports.Counter = Counter
exports.step = step
exports.round = round
exports.cleaner = cleaner
exports.labels = labels
exports.measure = measure
exports.default = default
return exports
