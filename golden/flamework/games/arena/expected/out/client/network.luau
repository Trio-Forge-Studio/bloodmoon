-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local _networking = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "networking")
local GlobalEvents = _networking.GlobalEvents
local GlobalFunctions = _networking.GlobalFunctions
local Events = GlobalEvents:createClient({}, {
	incomingIds = { "loaded" },
	incoming = {
		loaded = { { t.interface({
			coins = t.number,
			items = t.array(t.interface({
				id = t.string,
				amount = t.number,
				rarity = t.literalList({ 0, 1, 10 }),
				tags = t.optional(t.set(t.string)),
			})),
			settings = t.interface({
				music = t.boolean,
				volume = t.number,
			}),
			spawn = t.optional(t.Vector3),
		}) }, nil },
	},
	incomingUnreliable = {},
	outgoingIds = { "ready" },
	outgoingUnreliable = {},
	namespaceIds = { "combat", "inventory", "ui" },
	namespaces = {
		inventory = {
			incomingIds = { "changed" },
			incoming = {
				changed = { { t.array(t.interface({
					id = t.string,
					amount = t.number,
					rarity = t.literalList({ 0, 1, 10 }),
					tags = t.optional(t.set(t.string)),
				})) }, nil },
			},
			incomingUnreliable = {},
			outgoingIds = { "equip", "drop" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		ui = {
			incomingIds = { "notify" },
			incoming = {
				notify = { { t.string, t.literalList({ "info", "warn", "error" }) }, nil },
			},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		combat = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = { "attack", "block" },
			outgoingUnreliable = {
				block = true,
			},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
local Functions = GlobalFunctions:createClient({}, {
	incomingIds = {},
	incoming = {},
	outgoingIds = { "buy" },
	outgoing = {
		buy = t.boolean,
	},
	namespaceIds = { "shop" },
	namespaces = {
		shop = {
			incomingIds = {},
			incoming = {},
			outgoingIds = { "prices" },
			outgoing = {
				prices = t.map(t.string, t.number),
			},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
return {
	Events = Events,
	Functions = Functions,
}
