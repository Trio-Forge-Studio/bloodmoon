-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `string & {}`, which keeps the literals beside it apart for an editor, in guards, ids and lists.
local Flamework = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Flamework
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local isName = Flamework.createGuard(t.union(t.string, t.literal("a", "b")))
local isOpen = Flamework.createGuard(t.string)
local isSize = Flamework.createGuard(t.union(t.number, t.literal(1)))
local isTurned = Flamework.createGuard(t.string)
local isMaybe = Flamework.createGuard(t.optional(t.union(t.string, t.literal("a", "b"))))
local isProps = Flamework.createGuard(t.interface({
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
local isList = Flamework.createGuard(t.array(t.string))
local isMap = Flamework.createGuard(t.map(t.union(t.string, t.literal("a", "b")), t.union(t.number, t.literal(1))))
local isKeys = Flamework.createGuard(t.union(t.string, t.literal("a", "b")))
local isBrand = Flamework.createGuard(t.string)
local isPair = Flamework.createGuard(t.unionList({ t.string, t.interface({
	a = t.union(t.string, t.literal("a", "b")),
}), t.literal("a", "b") }))
local isPlain = Flamework.createGuard(t.union(t.string, t.literal("a")))
local text = "open_strings@Props"
-- @metadata macro
local function name(id, guard)
	return { id, guard }
end
name("Name", t.union(t.string, t.literal("a", "b")))
name("Open", t.string)
name("Size", t.union(t.number, t.literal(1)))
print(t.string(name))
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
	isPlain = isPlain,
	text = text,
}
