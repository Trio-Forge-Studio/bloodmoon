-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What Flamework writes for the rest of a union: its members in TypeScript's order, whichever of them was read first.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
-- Numbers the members of a union, as a serializer does. @metadata macro
local id = move.id
local _rest = {}
for _key, _value in move do
	if _key ~= "id" then
		_rest[_key] = _value
	end
end
local rest = _rest
print(last, id)
numbered({ { t.interface({
	kind = t.literal("jump"),
	height = t.string,
}), "jump" }, { t.interface({
	kind = t.literal("walk"),
	speed = t.number,
}), "walk" } })
guard(t.union(t.interface({
	kind = t.literal("jump"),
	height = t.string,
}), t.interface({
	kind = t.literal("walk"),
	speed = t.number,
})))
return nil
