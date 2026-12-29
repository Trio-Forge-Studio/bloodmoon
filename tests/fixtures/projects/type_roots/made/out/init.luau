-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local exports = {}
local _lamp = TS.import(script, TS.getModule(script, "@rbxts", "lamp"))
local lamp = _lamp.default
local light = _lamp.light
local shade = TS.import(script, TS.getModule(script, "@rbxts", "shade").out)
local deep = TS.import(script, TS.getModule(script, "@rbxts", "shade").out.deep).deep
local alone = TS.import(script, TS.getModule(script, "@rbxts", "lone")).alone
local close = TS.import(script, script, "near").close
local same = TS.import(script, TS.getModule(script, "@rbxts", "lamp")).light
local glow = {
	color = light(1),
}
print(lamp.on, #shade.lit, deep, alone, close, glow, same(2))
exports.light = TS.import(script, TS.getModule(script, "@rbxts", "lamp")).light
return exports
