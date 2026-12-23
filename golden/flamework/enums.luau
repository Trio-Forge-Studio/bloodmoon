-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Enums of the program: guards check for the values, identifiers use the names.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local Color
do
	local _inverse = {}
	Color = setmetatable({}, {
		__index = _inverse,
	})
	Color.Red = 0
	_inverse[0] = "Red"
	Color.Green = 5
	_inverse[5] = "Green"
	Color.Blue = 6
	_inverse[6] = "Blue"
end
local Text = {
	A = "a",
	B = 'é"',
}
local Mixed
do
	local _inverse = {}
	Mixed = setmetatable({}, {
		__index = _inverse,
	})
	Mixed.Zero = 0
	_inverse[0] = "Zero"
	Mixed.Word = "word"
	Mixed.Minus = -2
	_inverse[-2] = "Minus"
	Mixed.Half = 0.5
	_inverse[0.5] = "Half"
end
local One
do
	local _inverse = {}
	One = setmetatable({}, {
		__index = _inverse,
	})
	One.Only = 3
	_inverse[3] = "Only"
end
-- @metadata macro
-- @metadata macro
guard(t.literalList({ 0, 5, 6 }))
guard(t.literal(5))
guard(t.literal("a", "\u{00E9}\""))
guard(t.optional(t.literal("\u{00E9}\"")))
guard(t.literalList({ 0, "word", -2, 0.5 }))
guard(t.literal(3))
guard(t.literal(8, 9))
guard(t.literal(0, 6))
guard(t.union(t.string, t.literalList({ 0, 5, 6 })))
guard(t.interface({
	color = t.literalList({ 0, 5, 6 }),
	text = t.optional(t.literal("a")),
}))
id("enums@Color")
id("enums@Color.Red")
id("enums@One.Only")
id("enums@Color")
return nil
