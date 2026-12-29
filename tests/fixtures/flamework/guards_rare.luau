-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Guards of enums with a brand, of what is called with `new`, of `thread` and of services.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
-- The brand is not there at run time, so only the enum is checked.
local Rank
do
	local _inverse = {}
	Rank = setmetatable({}, {
		__index = _inverse,
	})
	Rank.Guest = 0
	_inverse[0] = "Guest"
	Rank.Member = 1
	_inverse[1] = "Member"
	Rank.Owner = 7
	_inverse[7] = "Owner"
end
local Team = {
	Red = "red",
	Blue = "blue",
}
local Only
do
	local _inverse = {}
	Only = setmetatable({}, {
		__index = _inverse,
	})
	Only.One = 0
	_inverse[0] = "One"
end
local isRank = guard(t.unionList({ t.literal(0), t.literal(1), t.literal(7) }))
local isGuest = guard(t.literal(0))
local isBlue = guard(t.literal("blue"))
local isOnly = guard(t.literal(0))
local isMaybeTeam = guard(t.optional(t.union(t.literal("red"), t.literal("blue"))))
local isMember = guard(t.interface({
	rank = t.unionList({ t.literal(0), t.literal(1), t.literal(7) }),
	teams = t.array(t.union(t.literal("red"), t.literal("blue"))),
	by = t.map(t.literal(7), t.number),
}))
local isTrue = guard(t.literal(true))
-- A function's own properties count, though none of them is checked.
local Base
do
	Base = {}
	function Base:constructor()
	end
end
local isMaker = guard(t.interface({}))
local isNamedMaker = guard(t.interface({
	title = t.string,
}))
local isMakers = guard(t.intersection(t.interface({}), t.map(t.string, t.union(t.any, t.none))))
local isNew = guard(t.interface({}))
local isAbstractNew = guard(t.interface({}))
local isBase = guard(t.interface({
	make = t.interface({}),
	maybe = t.optional(t.interface({})),
}))
local isBoth = guard(t.intersection(t.interface({}), t.interface({
	a = t.number,
})))
local isThread = guard(t.interface({}))
local isWaiting = guard(t.interface({
	waiting = t.interface({}),
	since = t.optional(t.interface({})),
	all = t.array(t.interface({})),
}))
local isEither = guard(t.union(t.string, t.interface({})))
-- Services with type parameters of their own.
local isGame = guard(t.instanceIsA("DataModel"))
local isProvider = guard(t.instanceIsA("ServiceProvider"))
local isSettings = guard(t.instanceIsA("GenericSettings"))
local isUser = guard(t.optional(t.instanceIsA("UserSettings")))
local isPages = guard(t.instanceIsA("Pages"))
local isRemote = guard(t.instanceIsA("RemoteEvent"))
local isTyped = guard(t.intersection(t.instanceIsA("ServiceProvider"), t.children({
	Folder = t.instanceIsA("Folder"),
})))
return {
	isRank = isRank,
	isGuest = isGuest,
	isBlue = isBlue,
	isOnly = isOnly,
	isMaybeTeam = isMaybeTeam,
	isMember = isMember,
	isTrue = isTrue,
	isMaker = isMaker,
	isNamedMaker = isNamedMaker,
	isMakers = isMakers,
	isNew = isNew,
	isAbstractNew = isAbstractNew,
	isBase = isBase,
	isBoth = isBoth,
	isThread = isThread,
	isWaiting = isWaiting,
	isEither = isEither,
	isGame = isGame,
	isProvider = isProvider,
	isSettings = isSettings,
	isUser = isUser,
	isPages = isPages,
	isRemote = isRemote,
	isTyped = isTyped,
}
