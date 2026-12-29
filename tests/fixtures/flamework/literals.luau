-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Text and numbers that need care to write again.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
-- @metadata macro
-- @metadata macro
guard(t.interface({
	["single \"quoted\""] = t.literal("it's \"here\""),
	["back\\slash"] = t.literal("a\nb"),
	["12"] = t.literal(0.5),
}))
guard(t.literalList({ "", 0, 1.25 }))
id("$ps:say \"hi\"")
guard(t.literal("\u{00E9}t", "\u{00E9}\u{2603}\u{1f600}"))
source("é", "source(\"\u{00E9}\")", 1)
source("a\n\"b\"", "source(\"a\\n\\\"b\\\"\")", 1)
source('single', "source('single')", 1)
source("after a tab", "source(\"after a tab\")", 19)
return nil
