-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The order of a union's members is the order TypeScript first met them in.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
local early = "third"
guard(t.union(t.interface({
	a = t.literalList({ "first", "second", "third" }),
}), t.interface({
	b = t.literal("first", "second"),
})))
guard(t.union(t.interface({
	a = t.literalList({ "first", "second", "third" }),
}), t.interface({
	b = t.literal("first", "second"),
})))
guard(t.interface({
	a = t.literalList({ "first", "second", "third" }),
}))
guard(t.interface({
	b = t.literal("first", "second"),
}))
guard(t.literalList({ "fourth", "second", "third" }))
guard(t.union(t.string, t.number))
guard(t.optional(t.union(t.boolean, t.number)))
guard(t.literalList({ "y", "z", true }))
guard(t.literalList({ "y", 1, 2, 3 }))
guard(t.unionList({ t.string, t.interface({
	a = t.literalList({ "first", "second", "third" }),
}), t.callback }))
guard(t.optional(t.unionList({ t.interface({
	a = t.literalList({ "first", "second", "third" }),
}), t.array(t.string), t.array(t.number) })))
print(early)
return nil
