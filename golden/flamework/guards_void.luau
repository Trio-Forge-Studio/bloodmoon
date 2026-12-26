-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What is `void`, and enums under another name.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
local isNothing = guard(t.none)
local isMarkedNothing = guard(t.none)
local isMarkedList = guard(t.map(t.string, t.strictArray(t.none, t.optional(t.string))))
local isNothingOrA = guard(t.union(t.none, t.literal("a")))
local isNothingOrTrue = guard(t.union(t.none, t.literal(true)))
local isMaybeNothing = guard(t.optional(t.none))
local isGiven = guard(t.interface({
	b = t.literal(1),
	c = t.string,
}))
local isLeft = guard(t.interface({
	a = t.none,
	b = t.optional(t.literal(1)),
	c = t.none,
}))
local isAxis = guard(t.literalList({ Enum.Axis.X, Enum.Axis.Y, Enum.Axis.Z }))
local isSomeAxis = guard(t.literalList({ Enum.Axis.X, Enum.Axis.Y, Enum.Axis.Z }))
local isAxes = guard(t.array(t.literalList({ Enum.Axis.X, Enum.Axis.Y, Enum.Axis.Z })))
local isAxisOf = guard(t.interface({
	a = t.literalList({ Enum.Axis.X, Enum.Axis.Y, Enum.Axis.Z }),
	b = t.literalList({ Enum.Axis.X, Enum.Axis.Y, Enum.Axis.Z }),
}))
local isOwnAxis = guard(t.enum(Enum.Axis))
local isWithoutAxis = guard(t.enum(Enum.Axis))
local isChosenAxis = guard(t.literalList({ Enum.Axis.X, Enum.Axis.Y, Enum.Axis.Z }))
return {
	isNothing = isNothing,
	isMarkedNothing = isMarkedNothing,
	isMarkedList = isMarkedList,
	isNothingOrA = isNothingOrA,
	isNothingOrTrue = isNothingOrTrue,
	isMaybeNothing = isMaybeNothing,
	isGiven = isGiven,
	isLeft = isLeft,
	isAxis = isAxis,
	isSomeAxis = isSomeAxis,
	isAxes = isAxes,
	isAxisOf = isAxisOf,
	isOwnAxis = isOwnAxis,
	isWithoutAxis = isWithoutAxis,
	isChosenAxis = isChosenAxis,
}
