-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- A method that uses only some of the type parameters around it is one type for all it does not use.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
local once = guard(t.callback)
local twice = guard(t.union(t.callback, t.callback))
local field = guard(t.callback)
local all = guard(t.interface({
	first = t.callback,
	second = t.union(t.callback, t.callback),
	field = t.callback,
	extra = t.union(t.interface({
		left = t.literal(1),
	}), t.interface({
		right = t.literal(1),
	})),
}))
return {
	once = once,
	twice = twice,
	field = field,
	all = all,
}
