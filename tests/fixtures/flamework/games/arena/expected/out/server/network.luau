-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local _networking = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "networking")
local GlobalEvents = _networking.GlobalEvents
local GlobalFunctions = _networking.GlobalFunctions
local Events = GlobalEvents:createServer({
	middleware = {
		ready = {},
		combat = {
			attack = { function(process)
				return function(player, target, power)
					return process(player, target, power)
				end
			end },
		},
	},
}, {
	incomingIds = { "ready" },
	incoming = {
		ready = { {}, nil },
	},
	incomingUnreliable = {},
	outgoingIds = { "loaded" },
	outgoingUnreliable = {},
	namespaceIds = { "combat", "inventory", "ui" },
	namespaces = {
		combat = {
			incomingIds = { "attack", "block" },
			incoming = {
				attack = { { t.instanceIsA("Model"), t.optional(t.number) }, nil },
				block = { { t.boolean }, nil },
			},
			incomingUnreliable = {
				block = true,
			},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		inventory = {
			incomingIds = { "equip", "drop" },
			incoming = {
				equip = { { t.number }, nil },
				drop = { { t.number, t.number }, nil },
			},
			incomingUnreliable = {},
			outgoingIds = { "changed" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		ui = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = { "notify" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
local Functions = GlobalFunctions:createServer({}, {
	incomingIds = { "buy" },
	incoming = {
		buy = { { t.string, t.number }, nil },
	},
	outgoingIds = {},
	outgoing = {},
	namespaceIds = { "shop" },
	namespaces = {
		shop = {
			incomingIds = { "prices" },
			incoming = {
				prices = { {}, nil },
			},
			outgoingIds = {},
			outgoing = {},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
return {
	Events = Events,
	Functions = Functions,
}
