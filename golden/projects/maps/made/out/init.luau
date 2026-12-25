-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
local make = TS.import(script, script, "shared", "shapes").make
local shapes = TS.import(script, script, "shared", "shapes")
exports.build = TS.import(script, script, "shared", "shapes").make
for _k, _v in TS.import(script, script, "shared", "told") or {} do
	exports[_k] = _v
end
exports.told = TS.import(script, script, "shared", "told")
-- What it is.
local Outer = {}
do
	local _container = Outer
	local Inner = {}
	do
		local _container_1 = Inner
		local one = 1
		_container_1.one = one
		local hidden = 2
		local Alias = Deep.Name
		local kept = {
			a = "",
		}
		_container_1.kept = kept
	end
	_container.Inner = Inner
end
local Inner = Outer.Inner
local made = make()
local value = {
	a = 1,
	f = function(self, x)
		return x
	end,
	g = function(z)
		return z
	end,
	h = made,
}
local default = value
exports.all = shapes
exports.Outer = Outer
exports.Inner = Inner
exports.made = made
exports.default = default
return exports
