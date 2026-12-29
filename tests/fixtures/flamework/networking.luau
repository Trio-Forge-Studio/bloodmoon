-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Events and functions, with the guards of what they receive.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local Networking = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "networking", "out").Networking
local GlobalEvents = Networking.createEvent("networking@GlobalEvents")
local GlobalFunctions = Networking.createFunction("networking@GlobalFunctions")
local Events = GlobalEvents:createServer({}, {
	incomingIds = { "buy", "move" },
	incoming = {
		buy = { { t.string, t.number }, nil },
		move = { { t.Vector3 }, nil },
	},
	incomingUnreliable = {
		move = true,
	},
	outgoingIds = { "bought" },
	outgoingUnreliable = {},
	namespaceIds = { "chat" },
	namespaces = {
		chat = {
			incomingIds = { "say" },
			incoming = {
				say = { { t.string }, t.string },
			},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
local Functions = GlobalFunctions:createServer({
	defaultTimeout = 5,
}, {
	incomingIds = { "ask" },
	incoming = {
		ask = { { t.string }, nil },
	},
	outgoingIds = { "reply" },
	outgoing = {
		reply = t.optional(t.string),
	},
	namespaceIds = {},
	namespaces = {},
})
Events.buy:connect(function(player, item, count)
	return print(player, item, count)
end)
Events.chat.say:connect(function(player, text)
	return print(player, text)
end)
return {
	GlobalEvents = GlobalEvents,
	GlobalFunctions = GlobalFunctions,
	Events = Events,
	Functions = Functions,
}
