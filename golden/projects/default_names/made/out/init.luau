-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
-- TypeScript's name for what is exported as `default` where it is declared is `default`, and by it the members of a union are sorted.
-- Two of them have one name, and go by where they are: by their file, and then by their place in it.
local t = TS.import(script, TS.getModule(script, "@rbxts", "t").lib).t
local _classes = TS.import(script, script, "kinds", "classes")
local Beta = _classes.default
local Yard = _classes.Yard
local able = _classes.able
local _macros = TS.import(script, script, "macros")
local guard = _macros.guard
local kinds = _macros.kinds
local both = guard(t.union(t.interface({
	kind = t.literal("zulu"),
	heavy = t.boolean,
}), t.interface({
	kind = t.literal("alpha"),
	count = t.number,
})))
local all = guard(t.unionList({ t.interface({
	kind = t.literal("mike"),
	loud = t.boolean,
}), t.interface({
	kind = t.literal("zed"),
	name = t.string,
}), t.interface({
	kind = t.literal("zulu"),
	heavy = t.boolean,
}), t.interface({
	kind = t.literal("alpha"),
	count = t.number,
}), t.interface({
	kind = t.literal("echo"),
	times = t.number,
}) }))
local packed = guard(t.unionList({ t.interface({
	kind = t.literal("nut"),
	width = t.number,
}), t.interface({
	kind = t.literal("bolt"),
	length = t.number,
}), t.interface({
	kind = t.literal("alpha"),
	count = t.number,
}) }))
local listed = guard(t.array(t.unionList({ t.interface({
	kind = t.literal("zulu"),
	heavy = t.boolean,
}), t.interface({
	kind = t.literal("alpha"),
	count = t.number,
}), t.interface({
	kind = t.literal("echo"),
	times = t.number,
}) })))
print((kinds({ "alpha", "count", "heavy", "kind", "zulu" })), (kinds({ "alpha", "count", "echo", "heavy", "kind", "loud", "mike", "name", "times", "zed", "zulu" })), (kinds({ "alpha", "bolt", "count", "kind", "length", "nut", "width" })))
local function pick(n)
	if n == 1 then
		return Beta.new()
	end
	if n == 2 then
		return able.new()
	end
	return Yard.new()
end
local function choose(n, a, z, e, q, m, b, u)
	if n == 1 then
		return a
	end
	if n == 2 then
		return e
	end
	if n == 3 then
		return z
	end
	if n == 4 then
		return q
	end
	if n == 5 then
		return m
	end
	return if n == 6 then b else u
end
local function made(a, z)
	return {
		first = if math.random() > 0.5 then a else z,
		second = { z, a },
	}
end
return {
	pick = pick,
	choose = choose,
	made = made,
	both = both,
	all = all,
	packed = packed,
	listed = listed,
}
