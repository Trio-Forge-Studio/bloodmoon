-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Guards for the types a single file can write, with a macro of its own.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
guard(t.string)
guard(t.number)
guard(t.boolean)
guard(t.none)
guard(t.any)
guard(t.union(t.any, t.none))
guard(t.literal("one"))
guard(t.literal(5))
guard(t.literal(-5))
guard(t.literal(true))
guard(t.literal("a", "b"))
guard(t.literalList({ "a", "b", "c" }))
guard(t.union(t.string, t.number))
guard(t.unionList({ t.boolean, t.string, t.number }))
guard(t.optional(t.string))
guard(t.optional(t.union(t.string, t.number)))
guard(t.literalList({ true, "x", 1 }))
guard(t.union(t.boolean, t.literal("x")))
guard(t.optional(t.union(t.number, t.literal("x"))))
guard(t.array(t.string))
guard(t.array(t.array(t.number)))
guard(t.array(t.union(t.string, t.number)))
guard(t.strictArray(t.string, t.number))
guard(t.strictArray(t.string, t.number, t.boolean))
guard(t.callback)
guard(t.any)
guard(t.any)
guard(t.interface({
	x = t.number,
	y = t.number,
}))
guard(t.interface({
	name = t.string,
	tags = t.array(t.string),
	parent = t.optional(t.interface({
		nested = t.interface({
			deep = t.interface({
				value = t.boolean,
			}),
		}),
		["quoted key"] = t.string,
		method = t.callback,
		callback = t.callback,
		later = t.optional(t.callback),
	})),
	x = t.number,
	y = t.number,
}))
guard(t.interface({
	nested = t.interface({
		deep = t.interface({
			value = t.boolean,
		}),
	}),
	["quoted key"] = t.string,
	method = t.callback,
	callback = t.callback,
	later = t.optional(t.callback),
}))
guard(t.interface({
	kept = t.string,
	any = t.any,
}))
guard(t.union(t.interface({
	kind = t.literal("circle"),
	radius = t.number,
}), t.interface({
	kind = t.literal("square"),
	size = t.number,
})))
guard(t.optional(t.union(t.interface({
	kind = t.literal("circle"),
	radius = t.number,
}), t.interface({
	kind = t.literal("square"),
	size = t.number,
}))))
guard(t.array(t.union(t.interface({
	kind = t.literal("circle"),
	radius = t.number,
}), t.interface({
	kind = t.literal("square"),
	size = t.number,
}))))
guard(t.intersection(t.interface({
	x = t.number,
	y = t.number,
}), t.interface({
	z = t.number,
})))
guard(t.intersectionList({ t.interface({
	x = t.number,
	y = t.number,
}), t.interface({
	z = t.number,
}), t.interface({
	w = t.number,
}) }))
guard(t.map(t.string, t.number))
guard(t.map(t.number, t.interface({
	x = t.number,
	y = t.number,
})))
guard(t.intersection(t.interface({
	size = t.number,
}), t.map(t.string, t.number)))
guard(t.string)
return nil
