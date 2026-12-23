-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Macros inside other code: the rewritten calls sit in any expression or statement.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
-- @metadata macro
-- @metadata macro
local checks = {
	item = guard(t.interface({
		name = t.string,
		count = t.optional(t.number),
	})),
	list = { guard(t.array(t.interface({
		name = t.string,
		count = t.optional(t.number),
	}))), guard(t.string) },
}
local function make(flag)
	if flag then
		return guard(t.optional(t.interface({
			name = t.string,
			count = t.optional(t.number),
		})))
	end
	local inner = function(x)
		return if x > 1 then guard(t.interface({
			name = t.string,
			count = t.optional(t.number),
		})) else id("nested@Item")
	end
	return inner(2)
end
for _, kind in { "a", "b" } do
	print(kind, (guard(t.interface({
		kind = t.literal("a", "b"),
	}))), id("nested@Item"))
end
local shared = guard(t.interface({
	name = t.string,
	count = t.optional(t.number),
}))
local function use()
	return { checks, make(true) }
end
return {
	use = use,
	shared = shared,
}
