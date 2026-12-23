-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Tuples with optional, rest and named elements.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
-- @metadata macro
-- @metadata macro
-- @metadata macro
guards({ {}, nil })
guards({ { t.string }, nil })
guards({ { t.string, t.optional(t.number) }, nil })
guards({ { t.string, t.optional(t.number) }, nil })
guards({ { t.string }, t.number })
guards({ { t.string, t.optional(t.boolean) }, t.union(t.string, t.number) })
guards({ {}, t.string })
guards({ { t.number }, t.string })
guards({ { t.string, t.optional(t.number) }, t.boolean })
guards({ {}, nil })
guards({ {}, t.string })
guard(t.strictArray(t.string, t.optional(t.number)))
guard(t.strictArray(t.string, t.number))
guard(t.interface({
	pair = t.strictArray(t.number, t.optional(t.string)),
}))
labels({})
labels({ "name", "count", "rest" })
labels({ "name", "" })
labels(nil)
labels({ "name", "count", "rest" })
both({
	labels = { "name" },
	guards = { { t.string }, nil },
})
return nil
