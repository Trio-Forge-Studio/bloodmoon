-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local Flamework = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Flamework
-- This file is read before those of its types, as it imports Flamework. The properties of an
-- interface get their types one after the other, so that "apple" comes before "fig".
local isOrder = Flamework.createGuard(t.interface({
	basket = t.optional(t.interface({
		fruits = t.array(t.literalList({ "apple", "fig", "melon" })),
	})),
	last = t.literal("apple", "fig"),
}))
-- Here "saw" comes before "awl", though another file adds to the interface.
local isStall = Flamework.createGuard(t.interface({
	crate = t.optional(t.interface({
		tools = t.array(t.literalList({ "saw", "awl", "axe" })),
	})),
	last = t.literal("saw", "awl"),
	open = t.boolean,
}))
return {
	isOrder = isOrder,
	isStall = isStall,
}
