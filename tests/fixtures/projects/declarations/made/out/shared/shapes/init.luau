-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local Point = TS.import(script, script, "point").Point
local Color
do
	local _inverse = {}
	Color = setmetatable({}, {
		__index = _inverse,
	})
	Color.Red = 0
	_inverse[0] = "Red"
	Color.Green = 4
	_inverse[4] = "Green"
	Color.Blue = 5
	_inverse[5] = "Blue"
end
local function circle(radius, at)
	if at == nil then
		at = Point.zero
	end
	return {
		kind = "circle",
		at = at,
		radius = radius,
	}
end
local area = function(shape)
	if shape.kind == "circle" then
		return math.pi * shape.radius ^ 2
	end
	return shape.side ^ 2
end
local Units = {}
do
	local _container = Units
	local METER = 1
	_container.METER = METER
	local inches = 39.37
	local toInches = function(meters)
		return meters * inches
	end
	_container.toInches = toInches
end
return {
	circle = circle,
	Color = Color,
	area = area,
	Units = Units,
}
