-- Compiled with roblox-ts v3.0.0-dev-d850993
local function shape()
	return {
		kind = "round",
		radius = 1,
	}
end
local part = game.Workspace:FindFirstChildOfClass("Part")
local form = shape()
local holder = {}
local parts = {}
local key = tostring(1)
local Things = {}
do
	local _container = Things
	local thing = game.Workspace:FindFirstChildOfClass("Part")
	_container.thing = thing
end
local main = game.Workspace:FindFirstChildOfClass("Model")
local default = main
return {
	shape = shape,
	part = part,
	form = form,
	holder = holder,
	parts = parts,
	key = key,
	Things = Things,
	default = default,
}
