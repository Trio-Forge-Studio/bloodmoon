-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Enums beside other enums and literals: their order is that in which TypeScript met them.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
local Late
do
	local _inverse = {}
	Late = setmetatable({}, {
		__index = _inverse,
	})
	Late.A = 7
	_inverse[7] = "A"
	Late.B = 8
	_inverse[8] = "B"
end
local First = {
	X = "x",
	Y = "y",
}
local Second
do
	local _inverse = {}
	Second = setmetatable({}, {
		__index = _inverse,
	})
	Second.X = "x"
	Second.Z = 4
	_inverse[4] = "Z"
end
local Third
do
	local _inverse = {}
	Third = setmetatable({}, {
		__index = _inverse,
	})
	Third.One = 0
	_inverse[0] = "One"
	Third.Two = 1
	_inverse[1] = "Two"
end
local used = "fifth"
local Fifth = {
	A = "a",
	B = "b",
}
local Sixth
do
	local _inverse = {}
	Sixth = setmetatable({}, {
		__index = _inverse,
	})
	Sixth.A = 0
	_inverse[0] = "A"
	Sixth.B = 1
	_inverse[1] = "B"
end
local Seventh
local function pick(value)
	return if value == "seven" then Seventh.K else value
end
Seventh = {
	J = "j",
	K = "k",
}
guard(t.literalList({ "early", 7, 7, 8 }))
guard(t.literalList({ "x", "y", "x", 4 }))
guard(t.interface({
	state = t.literalList({ "none", 0, 1 }),
	other = t.optional(t.literalList({ 3, "y", 5, 6 })),
}))
guard(t.literalList({ 0, 1, 5, 6 }))
guard(t.literalList({ 0, 1, 5, 6 }))
guard(t.literalList({ "z", "x", "y", "a", "b" }))
guard(t.union(t.interface({
	kind = t.literal(0),
	more = t.literal("a"),
}), t.interface({
	kind = t.literal(1),
	more = t.literal("a", "b"),
})))
guard(t.optional(t.literalList({ 0, 1, "j", "k" })))
guard(t.union(t.boolean, t.literalList({ "j", 1, "j" })))
guard(t.literalList({ "x", 4, "x", "y", 4 }))
print(used, pick(Seventh.J))
return nil
