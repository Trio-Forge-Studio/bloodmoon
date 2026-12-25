-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The order of names that several namespaces and both sides share.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local Networking = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "networking", "out").Networking
local first = "zeta"
print(first, "sold")
local events = Networking.createEvent("networking_order@events")
local server = events:createServer({}, {
	incomingIds = { "alpha", "sold", "zeta" },
	incoming = {
		sold = { {}, nil },
		zeta = { {}, nil },
		alpha = { { t.literalList({ "alpha", "bought", "x" }) }, nil },
	},
	incomingUnreliable = {},
	outgoingIds = { "alpha", "bought", "kept" },
	outgoingUnreliable = {},
	namespaceIds = { "middle", "mine", "shared", "yours" },
	namespaces = {
		shared = {
			incomingIds = { "one", "sold" },
			incoming = {
				one = { {}, nil },
				sold = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = { "one", "sold", "zero" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		mine = {
			incomingIds = { "two" },
			incoming = {
				two = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		middle = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = { "deep", "last", "other" },
			namespaces = {
				deep = {
					incomingIds = { "a", "b" },
					incoming = {
						b = { {}, nil },
						a = { {}, nil },
					},
					incomingUnreliable = {},
					outgoingIds = {},
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
				other = {
					incomingIds = { "c" },
					incoming = {
						c = { {}, nil },
					},
					incomingUnreliable = {},
					outgoingIds = { "d" },
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
				last = {
					incomingIds = {},
					incoming = {},
					incomingUnreliable = {},
					outgoingIds = { "e" },
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
			},
		},
		yours = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = { "three" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
local client = events:createClient({}, {
	incomingIds = { "alpha", "bought", "kept" },
	incoming = {
		kept = { {}, nil },
		alpha = { {}, nil },
		bought = { {}, nil },
	},
	incomingUnreliable = {},
	outgoingIds = { "alpha", "sold", "zeta" },
	outgoingUnreliable = {},
	namespaceIds = { "middle", "mine", "shared", "yours" },
	namespaces = {
		yours = {
			incomingIds = { "three" },
			incoming = {
				three = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		middle = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = { "deep", "last", "other" },
			namespaces = {
				other = {
					incomingIds = { "d" },
					incoming = {
						d = { {}, nil },
					},
					incomingUnreliable = {},
					outgoingIds = { "c" },
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
				last = {
					incomingIds = { "e" },
					incoming = {
						e = { {}, nil },
					},
					incomingUnreliable = {},
					outgoingIds = {},
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
				deep = {
					incomingIds = {},
					incoming = {},
					incomingUnreliable = {},
					outgoingIds = { "a", "b" },
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
			},
		},
		shared = {
			incomingIds = { "one", "sold", "zero" },
			incoming = {
				sold = { {}, nil },
				one = { {}, nil },
				zero = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = { "one", "sold" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		mine = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = { "two" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
local extended = Networking.createEvent("networking_order@extended.createServer"):createServer({}, {
	incomingIds = { "alpha", "more", "sold", "zeta" },
	incoming = {
		sold = { {}, nil },
		zeta = { {}, nil },
		alpha = { { t.literalList({ "alpha", "bought", "x" }) }, nil },
		more = { {}, nil },
	},
	incomingUnreliable = {},
	outgoingIds = { "alpha", "bought", "kept" },
	outgoingUnreliable = {},
	namespaceIds = { "earlier", "middle", "mine", "shared", "yours" },
	namespaces = {
		shared = {
			incomingIds = { "one", "sold" },
			incoming = {
				one = { {}, nil },
				sold = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = { "one", "sold", "zero" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		mine = {
			incomingIds = { "two" },
			incoming = {
				two = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		middle = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = { "deep", "last", "other" },
			namespaces = {
				deep = {
					incomingIds = { "a", "b" },
					incoming = {
						b = { {}, nil },
						a = { {}, nil },
					},
					incomingUnreliable = {},
					outgoingIds = {},
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
				other = {
					incomingIds = { "c" },
					incoming = {
						c = { {}, nil },
					},
					incomingUnreliable = {},
					outgoingIds = { "d" },
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
				last = {
					incomingIds = {},
					incoming = {},
					incomingUnreliable = {},
					outgoingIds = { "e" },
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
			},
		},
		earlier = {
			incomingIds = { "f" },
			incoming = {
				f = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		yours = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = { "three" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
local swapped = Networking.createEvent("networking_order@swapped.createServer"):createServer({}, {
	incomingIds = { "alpha", "bought", "kept" },
	incoming = {
		kept = { {}, nil },
		alpha = { {}, nil },
		bought = { {}, nil },
	},
	incomingUnreliable = {},
	outgoingIds = { "alpha", "sold", "zeta" },
	outgoingUnreliable = {},
	namespaceIds = { "middle", "mine", "shared", "yours" },
	namespaces = {
		yours = {
			incomingIds = { "three" },
			incoming = {
				three = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		middle = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = { "deep", "last", "other" },
			namespaces = {
				other = {
					incomingIds = { "d" },
					incoming = {
						d = { {}, nil },
					},
					incomingUnreliable = {},
					outgoingIds = { "c" },
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
				last = {
					incomingIds = { "e" },
					incoming = {
						e = { {}, nil },
					},
					incomingUnreliable = {},
					outgoingIds = {},
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
				deep = {
					incomingIds = {},
					incoming = {},
					incomingUnreliable = {},
					outgoingIds = { "a", "b" },
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
			},
		},
		shared = {
			incomingIds = { "one", "sold", "zero" },
			incoming = {
				sold = { {}, nil },
				one = { {}, nil },
				zero = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = { "one", "sold" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
		mine = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = { "two" },
			outgoingUnreliable = {},
			namespaceIds = {},
			namespaces = {},
		},
	},
})
return {
	server = server,
	client = client,
	extended = extended,
	swapped = swapped,
}
