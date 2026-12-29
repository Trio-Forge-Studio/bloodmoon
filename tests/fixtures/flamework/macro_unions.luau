-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
local function told(meta)
	return meta
end
-- @metadata macro
local function guarded(value, meta)
	return meta
end
-- @metadata macro
local function names(meta)
	return meta
end
-- Each part of the union gets a condition of its own, and what is asked is asked of all of them.
print((told("Alpha | { only: number; }")))
print((told("Alpha | Beta")))
print((told("Alpha")))
print((told("plain")))
print((guarded(1, t.union(t.interface({
	hp = t.number,
}), t.interface({
	mp = t.number,
})))))
-- What has no name has an empty one.
print((names({})))
print((names({ "a", "b" })))
print((names({ "" })))
print((names({ "", "" })))
print((names({ "", "" })))
return nil
