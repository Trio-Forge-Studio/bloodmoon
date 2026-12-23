-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Middleware, namespaces and functions of networking.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local Networking = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "networking", "out").Networking
local events = Networking.createEvent("networking_more@events")
local functions = Networking.createFunction("networking_more@functions")
local log = function(processNext, event)
	print(event.name)
	return function(player, ...)
		local args = { ... }
		return processNext(player, unpack(args))
	end
end
local server = events:createServer({
	disableIncomingGuards = true,
	middleware = {
		buy = { function(processNext)
			return function(player, item, count)
				return processNext(player, item, count)
			end
		end },
		["two words"] = {},
		chat = {
			say = { log },
			deep = {
				leave = {},
			},
		},
	},
}, {
	incomingIds = { "buy", "two words" },
	incoming = {
		buy = { { t.string, t.optional(t.number) }, nil },
		["two words"] = { { t.Vector3 }, nil },
	},
	incomingUnreliable = {},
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
			outgoingIds = { "said" },
			outgoingUnreliable = {},
			namespaceIds = { "deep" },
			namespaces = {
				deep = {
					incomingIds = { "leave" },
					incoming = {
						leave = { {}, nil },
					},
					incomingUnreliable = {},
					outgoingIds = {},
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
			},
		},
	},
})
local client = events:createClient({
	middleware = {
		bought = {},
	},
}, {
	incomingIds = { "bought" },
	incoming = {
		bought = { { t.interface({
			name = t.string,
			price = t.number,
		}) }, nil },
	},
	incomingUnreliable = {},
	outgoingIds = { "buy", "two words" },
	outgoingUnreliable = {},
	namespaceIds = { "chat" },
	namespaces = {
		chat = {
			incomingIds = { "said" },
			incoming = {
				said = { { t.instanceIsA("Player"), t.string }, nil },
			},
			incomingUnreliable = {},
			outgoingIds = { "say" },
			outgoingUnreliable = {},
			namespaceIds = { "deep" },
			namespaces = {
				deep = {
					incomingIds = {},
					incoming = {},
					incomingUnreliable = {},
					outgoingIds = { "leave" },
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
			},
		},
	},
})
local asks = functions:createServer({
	middleware = {
		ask = {},
		shop = {
			price = {},
		},
	},
	warnOnInvalidGuards = false,
}, {
	incomingIds = { "ask" },
	incoming = {
		ask = { { t.string, t.optional(t.boolean) }, nil },
	},
	outgoingIds = { "ready" },
	outgoing = {
		ready = t.boolean,
	},
	namespaceIds = { "shop" },
	namespaces = {
		shop = {
			incomingIds = { "price" },
			incoming = {
				price = { { t.literal("a", "b") }, nil },
			},
			outgoingIds = {},
			outgoing = {},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
local answers = functions:createClient({}, {
	incomingIds = { "ready" },
	incoming = {
		ready = { {}, nil },
	},
	outgoingIds = { "ask" },
	outgoing = {
		ask = t.optional(t.number),
	},
	namespaceIds = { "shop" },
	namespaces = {
		shop = {
			incomingIds = {},
			incoming = {},
			outgoingIds = { "price" },
			outgoing = {
				price = t.number,
			},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
server.bought:fire({}, {
	name = "a",
	price = 1,
})
server.chat.said:broadcast(nil, "b")
server.chat.deep.leave:connect(function(player)
	return print(player)
end)
server["two words"]:connect(function(player, at)
	return print(player, at)
end)
client.buy:fire("a")
client.chat.say("a", "b", "c")
client.bought:connect(function(_param)
	local name = _param.name
	local price = _param.price
	return print(name, price)
end)
asks.ask:setCallback(function(player, question, urgent)
	return if urgent then #question else nil
end)
asks.shop.price:setCallback(function(player, item)
	return if item == "a" then 1 else 2
end)
asks.ready:invoke(nil):andThen(function(ready)
	return print(ready)
end)
answers.shop.price:invoke("a"):andThen(function(price)
	return print(price)
end)
return nil
