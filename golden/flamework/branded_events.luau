-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Records and maps whose keys are brands, as what events and functions take and give.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local Networking = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "networking", "out").Networking
local events = Networking.createEvent("branded_events@events")
local functions = Networking.createFunction("branded_events@functions")
local server = events:createServer({}, {
	incomingIds = { "scores", "slots", "mapped", "maps", "lists" },
	incoming = {
		scores = { { t.map(t.string, t.number) }, nil },
		slots = { { t.map(t.number, t.string), t.optional(t.map(t.string, t.optional(t.number))) }, nil },
		mapped = { { t.map(t.string, t.number), t.intersection(t.interface({
			title = t.string,
		}), t.map(t.string, t.string)) }, nil },
		maps = { { t.map(t.string, t.number), t.set(t.number) }, nil },
		lists = { { t.array(t.map(t.string, t.number)) }, t.map(t.number, t.number) },
	},
	incomingUnreliable = {},
	outgoingIds = { "changed" },
	outgoingUnreliable = {},
	namespaceIds = { "bags" },
	namespaces = {
		bags = {
			incomingIds = { "open" },
			incoming = {
				open = { { t.map(t.string, t.map(t.number, t.number)) }, nil },
			},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
local client = events:createClient({}, {
	incomingIds = { "changed" },
	incoming = {
		changed = { { t.intersection(t.interface({
			all = t.number,
		}), t.map(t.string, t.number)) }, nil },
	},
	incomingUnreliable = {},
	outgoingIds = { "scores", "slots", "mapped", "maps", "lists" },
	outgoingUnreliable = {},
	namespaceIds = { "bags" },
	namespaces = {
		bags = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = { "open" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
local answers = functions:createServer({}, {
	incomingIds = { "read" },
	incoming = {
		read = { { t.string, t.map(t.number, t.string) }, nil },
	},
	outgoingIds = { "ready" },
	outgoing = {
		ready = t.optional(t.map(t.number, t.boolean)),
	},
	namespaceIds = {},
	namespaces = {},
})
local asks = functions:createClient({}, {
	incomingIds = { "ready" },
	incoming = {
		ready = { {}, nil },
	},
	outgoingIds = { "read" },
	outgoing = {
		read = t.map(t.string, t.number),
	},
	namespaceIds = {},
	namespaces = {},
})
return {
	events = events,
	functions = functions,
	server = server,
	client = client,
	answers = answers,
	asks = asks,
}
