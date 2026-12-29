-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Roblox's enums, whole and in part. Needs the real declarations.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
-- @metadata macro
guard(t.interface({
	material = t.enum(Enum.Material),
	axis = t.optional(t.literalList({ Enum.Axis.X, Enum.Axis.Y, Enum.Axis.Z })),
	one = t.literal(Enum.Axis.X),
	some = t.literal(Enum.Axis.X, Enum.Axis.Z),
	two = t.literalList({ Enum.NormalId.Back, Enum.NormalId.Bottom, Enum.NormalId.Front, Enum.NormalId.Left, Enum.NormalId.Right, Enum.NormalId.Top, Enum.Axis.X, Enum.Axis.Y, Enum.Axis.Z }),
	mixed = t.optional(t.union(t.Vector3, t.literal("left", Enum.Axis.Y))),
}))
guard(t.enum(Enum.Axis))
guard(t.literalList({ Enum.NormalId.Left, Enum.NormalId.Top, Enum.Axis.X, Enum.Axis.Y, Enum.Axis.Z }))
guard(t.EnumItem)
id("@rbxts/types:include/generated/enums@Enum.Axis.X")
return nil
