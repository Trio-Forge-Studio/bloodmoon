-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local Element = TS.import(script, TS.getModule(script, "@rbxts", "element"))
local install = TS.import(script, TS.getModule(script, "@rbxts", "plugin")).install
local _world = TS.import(script, TS.getModule(script, "@rbxts", "world"))
local make = _world.default
local Extra = _world.Extra
local plugged = _world.plugged
local Tools = _world.Tools
local version = _world.version
local World = _world.World
local _common = TS.import(script, script, "common")
local here = _common.here
local names = _common.names
local world = World.new("a")
for _, x in world:plug(2) do
	print(x)
end
install(make())
print(Extra.new().extra, plugged, version, Tools.first(), Tools.second())
local options = {
	deep = true,
	size = 1,
}
local pair = { "a", options }
local tool = {
	name = "a",
	size = 2,
}
local function hear(events)
	events:start()
	events:stop("done")
end
local send = {
	move = function(by)
		return print(by + 1)
	end,
}
local take = {
	ping = function() end,
	sync = function(_param)
		local list = _param.list
		return print(#list)
	end,
}
local added = {
	here = here,
	names = "sync",
}
print(pair[1], tool.size, send, take, added, names)
print(Element.create("a", {
	key = "b",
	color = "red",
}).color)
return {
	hear = hear,
}
