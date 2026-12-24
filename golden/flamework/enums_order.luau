-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Where TypeScript first meets an enum: in members, parameters and branches too.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
local A1
do
	local _inverse = {}
	A1 = setmetatable({}, {
		__index = _inverse,
	})
	A1.P = 0
	_inverse[0] = "P"
	A1.Q = 4
	_inverse[4] = "Q"
end
local A2 = {
	P = "p",
	Q = "q",
}
local A3
do
	local _inverse = {}
	A3 = setmetatable({}, {
		__index = _inverse,
	})
	A3.P = "p3"
	A3.Q = 9
	_inverse[9] = "Q"
end
local A4
do
	local _inverse = {}
	A4 = setmetatable({}, {
		__index = _inverse,
	})
	A4.P = 4
	_inverse[4] = "P"
	A4.R = 77
	_inverse[77] = "R"
end
local A5 = {
	S = "s5",
	T = "t5",
}
local A6 = {
	S = "s6",
	T = "t6",
}
local A7 = {
	S = "s7",
	T = "t7",
}
local A8 = {
	S = "s8",
	T = "t8",
}
local A9 = {
	S = "s9",
	T = "t9",
}
local lot = {
	x = A3.P,
	y = A2.Q,
	n = 77,
}
local Box
do
	Box = setmetatable({}, {
		__tostring = function()
			return "Box"
		end,
	})
	Box.__index = Box
	function Box.new(...)
		local self = setmetatable({}, Box)
		return self:constructor(...) or self
	end
	function Box:constructor()
		self.kind = A5.S
	end
	function Box:get()
		return self.kind
	end
	function Box:set(kind)
		print(kind)
	end
end
local function make(options, ...)
	local rest = { ... }
	return { options, rest }
end
guard(t.literalList({ 0, 4, "p3", 9, "p", "q", 4, 77 }))
guard(t.literalList({ 4, 77, "s6", "s6", "t6", "s5", "t5", "s7", "t7", "s9", "t9", "s8", "t8", "zzz", "cond", 12 }))
guard(t.literalList({ "s7", "t7", "s9", "t9", "cond", 12 }))
guard(t.interface({
	a = t.optional(t.literalList({ "p", "s9", "t9", "s8" })),
	b = t.array(t.literalList({ 0, 4, 4, 77 })),
}))
guard(t.literalList({ "p", "q", "s6", "t6", "s5", "t5" }))
print(lot, Box.new(), make)
return nil
