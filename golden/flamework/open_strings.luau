-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `string & {}`, which keeps the literals beside it apart for an editor, in guards, ids and lists.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
local isName = guard(t.union(t.string, t.literal("a", "b")))
local isOpen = guard(t.string)
local isSize = guard(t.union(t.number, t.literal(1)))
local isTurned = guard(t.string)
local isMaybe = guard(t.optional(t.union(t.string, t.literal("a", "b"))))
local isProps = guard(t.interface({
	name = t.optional(t.union(t.string, t.literal("a", "b"))),
	open = t.string,
	size = t.union(t.number, t.literal(1)),
	names = t.array(t.union(t.string, t.literal("a", "b"))),
	table = t.intersection(t.interface({
		a = t.number,
		b = t.number,
	}), t.map(t.string, t.number)),
	pair = t.strictArray(t.union(t.string, t.literal("a", "b")), t.optional(t.union(t.number, t.literal(1)))),
	either = t.optional(t.union(t.string, t.number)),
}))
local isList = guard(t.array(t.string))
local isMap = guard(t.map(t.union(t.string, t.literal("a", "b")), t.union(t.number, t.literal(1))))
local isKeys = guard(t.union(t.string, t.literal("a", "b")))
local isBrand = guard(t.string)
local isPair = guard(t.unionList({ t.string, t.interface({
	a = t.union(t.string, t.literal("a", "b")),
}), t.literal("a", "b") }))
local isKeyed = guard(t.map(t.string, t.number))
local isCounted = guard(t.map(t.number, t.union(t.string, t.literal("a", "b"))))
local isMarked = guard(t.map(t.string, t.number))
local isOwn = guard(t.intersection(t.interface({
	a = t.string,
}), t.map(t.string, t.number)))
local isBranded = guard(t.map(t.string, t.number))
local isBoth = guard(t.intersection(t.intersection(t.interface({
	a = t.number,
	b = t.number,
}), t.map(t.string, t.number)), t.interface({
	c = t.number,
})))
local isPlain = guard(t.union(t.string, t.literal("a")))
-- @metadata macro
local function name(id, shape)
	return { id, shape }
end
name("Name", t.union(t.string, t.literal("a", "b")))
name("Open", t.string)
name("Size", t.union(t.number, t.literal(1)))
return {
	name = name,
	isName = isName,
	isOpen = isOpen,
	isSize = isSize,
	isTurned = isTurned,
	isMaybe = isMaybe,
	isProps = isProps,
	isList = isList,
	isMap = isMap,
	isKeys = isKeys,
	isBrand = isBrand,
	isPair = isPair,
	isKeyed = isKeyed,
	isCounted = isCounted,
	isMarked = isMarked,
	isOwn = isOwn,
	isBranded = isBranded,
	isBoth = isBoth,
	isPlain = isPlain,
}
