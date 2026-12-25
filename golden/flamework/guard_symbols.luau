-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Guards for types that hold unique symbols, which only mark a type: there are none in Luau.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
guard(t.interface({}))
guard(t.interface({
	name = t.string,
}))
guard(t.interface({
	kind = t.none,
	either = t.none,
	named = t.string,
}))
guard(t.interface({}))
guard(t.array(t.interface({})))
guard(t.optional(t.interface({})))
guard(t.union(t.string, t.interface({})))
guard(t.interface({
	done = t.interface({}),
	count = t.number,
}))
guard(t.string)
guard(t.none)
guard(t.none)
guard(t.number)
guard(t.union(t.boolean, t.literal("a")))
guard(t.string)
guard(t.intersection(t.interface({
	name = t.string,
}), t.interface({
	more = t.number,
})))
return nil
