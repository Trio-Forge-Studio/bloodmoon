-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Records and maps whose keys are brands: a guard looks at the keys as at the text or number they are.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
-- @metadata macro
local byText = guard(t.map(t.string, t.number))
local byNumber = guard(t.map(t.number, t.number))
local mapped = guard(t.map(t.string, t.number))
local mappedNumber = guard(t.map(t.number, t.optional(t.string)))
local signature = guard(t.map(t.string, t.boolean))
local inside = guard(t.interface({
	coins = t.number,
	scores = t.map(t.string, t.number),
	names = t.optional(t.map(t.number, t.string)),
}))
local beside = guard(t.intersection(t.interface({
	title = t.string,
}), t.map(t.string, t.string)))
local besideNumber = guard(t.intersection(t.interface({
	size = t.number,
}), t.map(t.number, t.number)))
local met = guard(t.intersection(t.interface({
	a = t.number,
}), t.map(t.string, t.number)))
local map = guard(t.map(t.string, t.number))
local mapNumber = guard(t.map(t.number, t.string))
local set = guard(t.set(t.string))
local setNumber = guard(t.set(t.number))
local partial = guard(t.map(t.string, t.optional(t.number)))
local partialNumber = guard(t.map(t.number, t.optional(t.number)))
local readonly = guard(t.map(t.string, t.number))
local both = guard(t.map(t.string, t.optional(t.number)))
local partialData = guard(t.interface({
	coins = t.optional(t.number),
	scores = t.optional(t.map(t.string, t.number)),
	names = t.optional(t.map(t.number, t.string)),
}))
local readonlySheet = guard(t.intersection(t.interface({
	title = t.string,
}), t.map(t.string, t.string)))
local orAll = guard(t.intersection(t.interface({
	all = t.number,
}), t.map(t.string, t.number)))
local orNone = guard(t.intersection(t.interface({
	["0"] = t.number,
}), t.map(t.number, t.number)))
local inner = guard(t.map(t.string, t.map(t.string, t.number)))
local innerNumber = guard(t.map(t.string, t.map(t.number, t.interface({
	count = t.number,
}))))
local list = guard(t.array(t.map(t.string, t.number)))
local listInside = guard(t.map(t.string, t.array(t.map(t.number, t.string))))
local optional = guard(t.optional(t.map(t.string, t.number)))
local nominal = guard(t.map(t.string, t.number))
local picked = guard(t.interface({
	scores = t.map(t.string, t.number),
}))
local without = guard(t.interface({
	coins = t.number,
	names = t.optional(t.map(t.number, t.string)),
}))
local text = id("Record<UserId, number>")
return {
	byText = byText,
	byNumber = byNumber,
	mapped = mapped,
	mappedNumber = mappedNumber,
	signature = signature,
	inside = inside,
	beside = beside,
	besideNumber = besideNumber,
	met = met,
	map = map,
	mapNumber = mapNumber,
	set = set,
	setNumber = setNumber,
	partial = partial,
	partialNumber = partialNumber,
	readonly = readonly,
	both = both,
	partialData = partialData,
	readonlySheet = readonlySheet,
	orAll = orAll,
	orNone = orNone,
	inner = inner,
	innerNumber = innerNumber,
	list = list,
	listInside = listInside,
	optional = optional,
	nominal = nominal,
	picked = picked,
	without = without,
	text = text,
}
