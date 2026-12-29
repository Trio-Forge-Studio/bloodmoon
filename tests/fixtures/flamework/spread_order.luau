-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What Flamework writes for objects made anew from each member of a union: in TypeScript's order, whichever member was read first.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
-- Numbers the members of a union, as a serializer does. Without the guard, which holds the member, texts would settle the order. @metadata macro
local _object = table.clone(either)
setmetatable(_object, nil)
local spread = _object
local _object_1 = {
	m = first.n,
}
for _k, _v in either do
	_object_1[_k] = _v
end
local after = _object_1
guard(t.union(t.interface({
	n = t.number,
}), t.interface({
	n = t.string,
})))
guard(t.union(t.interface({
	n = t.number,
	m = t.string,
}), t.interface({
	n = t.string,
	m = t.string,
})))
local _object_2 = table.clone(move)
setmetatable(_object_2, nil)
local copy = _object_2
local _object_3 = table.clone(move)
setmetatable(_object_3, nil)
local _object_4 = table.clone(move)
setmetatable(_object_4, nil)
_object_4.more = 1
local wide = { _object_3, _object_4 }
print(last)
numbered({ { t.interface({
	kind = t.literal("jump"),
	id = t.number,
	height = t.string,
}), "jump" }, { t.interface({
	kind = t.literal("walk"),
	id = t.number,
	speed = t.number,
}), "walk" } })
numbered({ { t.interface({
	kind = t.literal("jump"),
	id = t.number,
	height = t.string,
}), "jump" }, { t.interface({
	kind = t.literal("walk"),
	id = t.number,
	speed = t.number,
}), "walk" }, { t.interface({
	kind = t.literal("jump"),
	id = t.number,
	height = t.string,
	more = t.number,
}), "jump" }, { t.interface({
	kind = t.literal("walk"),
	id = t.number,
	speed = t.number,
	more = t.number,
}), "walk" } })
-- These are sorted by where `Slow` and `Fast` are declared. Their signature is one and the same.
local begun = begin
numbered({ { t.callback, "slow" }, { t.callback, "fast" } })
return nil
