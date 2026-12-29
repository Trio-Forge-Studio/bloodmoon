-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The guard of a spread union: its members in TypeScript's order, whichever of them was read first.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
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
return nil
