-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Middleware is read before the names of the events are listed.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local Networking = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "networking", "out").Networking
local e = Networking.createEvent("networking_config@e")
local s = e:createServer({
	middleware = {
		m1 = {},
		nb = {
			q = {},
		},
	},
}, {
	incomingIds = { "m2", "m1" },
	incoming = {
		m2 = { { t.string }, nil },
		m1 = { {}, nil },
	},
	incomingUnreliable = {},
	outgoingIds = { "m2", "m3" },
	outgoingUnreliable = {},
	namespaceIds = { "nc", "both", "nd", "na", "nb" },
	namespaces = {
		both = {
			incomingIds = { "p" },
			incoming = {
				p = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = { "p", "r" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		na = {
			incomingIds = { "x", "y" },
			incoming = {
				x = { {}, nil },
				y = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		nb = {
			incomingIds = { "q" },
			incoming = {
				q = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		nc = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = { "z" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		nd = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = { "w" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
return {
	s = s,
}
