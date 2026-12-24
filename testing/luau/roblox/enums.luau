-- The enums we know, by hand: those the data types need and a few that tests name often. The class database takes
-- this file's place later; only `enum(name)` is asked. The order is Roblox's.

export type Item = { name: string, value: number }

local function items(list: string): { Item }
	local found = {}
	for name, number in string.gmatch(list, "(%w+)=(%d+)") do
		table.insert(found, { name = name, value = tonumber(number) :: number })
	end
	return found
end

local enums: { [string]: { Item } } = {
	Axis = items("X=0 Y=1 Z=2"),
	EasingDirection = items("In=0 Out=1 InOut=2"),
	EasingStyle = items(
		"Linear=0 Sine=1 Back=2 Quad=3 Quart=4 Quint=5 Bounce=6 Elastic=7 Exponential=8 Circular=9 Cubic=10"
			.. " Bezier=11 Spring=12"
	),
	NormalId = items("Right=0 Top=1 Back=2 Left=3 Bottom=4 Front=5"),
	PartType = items("Ball=0 Block=1 Cylinder=2 Wedge=3 CornerWedge=4 Capsule=5"),
	PlaybackState = items("Begin=0 Delayed=1 Playing=2 Paused=3 Completed=4 Cancelled=5"),
	RotationOrder = items("XYZ=0 XZY=1 YZX=2 YXZ=3 ZXY=4 ZYX=5"),
	SignalBehavior = items("Default=0 Immediate=1 Deferred=2 AncestryDeferred=3"),
	UserInputState = items("Begin=0 Change=1 End=2 Cancel=3 None=4"),
}

return function(name: string): { Item }?
	return enums[name]
end
