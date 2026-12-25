-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The order that a guard has the literals of a union in, with a macro of its own.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
-- TypeScript looks at a member with all that is written in it before the next one, so "apple" comes first.
local isKept = guard(t.interface({
	basket = t.interface({
		fruit = t.literal("apple", "fig"),
	}),
	last = t.literal("apple", "fig"),
}))
-- An interface that is declared later has its turn later: "red" comes first.
local isPainted = guard(t.interface({
	inside = t.interface({
		color = t.literal("red", "blue"),
	}),
	outside = t.literal("red", "blue"),
}))
-- Holding the members against an index signature looks into them as well.
local isListed = guard(t.intersection(t.interface({
	first = t.interface({
		size = t.literal("tiny", "huge"),
	}),
	second = t.literal("tiny", "huge"),
}), t.map(t.string, t.union(t.string, t.interface({
	size = t.string,
})))))
-- But for one that takes anything: "new" comes first.
local isLoose = guard(t.intersection(t.interface({
	first = t.interface({
		age = t.literal("new", "old"),
	}),
	second = t.literal("new", "old"),
}), t.map(t.string, t.union(t.any, t.none))))
-- So it goes with what an interface extends.
local isExtended = guard(t.interface({
	inner = t.interface({
		side = t.literal("left", "right"),
	}),
	other = t.literal("left", "right"),
}))
return {
	isKept = isKept,
	isPainted = isPainted,
	isListed = isListed,
	isLoose = isLoose,
	isExtended = isExtended,
}
