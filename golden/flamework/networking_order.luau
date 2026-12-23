-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The order of names that several namespaces and both sides share.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local Networking = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "networking", "out").Networking
local first = "zeta"
print(first, "sold")
local events = Networking.createEvent("networking_order@events")
local server = events:createServer({}, {
	incomingIds = { "zeta", "sold", "alpha" },
	incoming = {
		zeta = { {}, nil },
		sold = { {}, nil },
		alpha = { { t.literalList({ "bought", "x", "alpha" }) }, nil },
	},
	incomingUnreliable = {},
	outgoingIds = { "alpha", "bought", "kept" },
	outgoingUnreliable = {},
	namespaceIds = { "yours", "middle", "shared", "mine" },
	namespaces = {
		middle = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = { "deep", "other", "last" },
			namespaces = {
				deep = {
					incomingIds = { "b", "a" },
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
		shared = {
			incomingIds = { "sold", "one" },
			incoming = {
				sold = { {}, nil },
				one = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = { "sold", "one", "zero" },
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
		bought = { {}, nil },
		kept = { {}, nil },
		alpha = { {}, nil },
	},
	incomingUnreliable = {},
	outgoingIds = { "zeta", "sold", "alpha" },
	outgoingUnreliable = {},
	namespaceIds = { "yours", "middle", "shared", "mine" },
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
			namespaceIds = { "deep", "other", "last" },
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
					outgoingIds = { "b", "a" },
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
			},
		},
		shared = {
			incomingIds = { "sold", "one", "zero" },
			incoming = {
				sold = { {}, nil },
				one = { {}, nil },
				zero = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = { "sold", "one" },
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
	incomingIds = { "zeta", "sold", "alpha", "more" },
	incoming = {
		zeta = { {}, nil },
		sold = { {}, nil },
		alpha = { { t.literalList({ "bought", "x", "alpha" }) }, nil },
		more = { {}, nil },
	},
	incomingUnreliable = {},
	outgoingIds = { "alpha", "bought", "kept" },
	outgoingUnreliable = {},
	namespaceIds = { "yours", "middle", "shared", "mine", "earlier" },
	namespaces = {
		middle = {
			incomingIds = {},
			incoming = {},
			incomingUnreliable = {},
			outgoingIds = {},
			outgoingUnreliable = {},
			namespaceIds = { "deep", "other", "last" },
			namespaces = {
				deep = {
					incomingIds = { "b", "a" },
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
		shared = {
			incomingIds = { "sold", "one" },
			incoming = {
				sold = { {}, nil },
				one = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = { "sold", "one", "zero" },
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
		bought = { {}, nil },
		kept = { {}, nil },
		alpha = { {}, nil },
	},
	incomingUnreliable = {},
	outgoingIds = { "zeta", "sold", "alpha" },
	outgoingUnreliable = {},
	namespaceIds = { "yours", "middle", "shared", "mine" },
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
			namespaceIds = { "deep", "other", "last" },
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
					outgoingIds = { "b", "a" },
					outgoingUnreliable = {},
					namespaceIds = {},
					namespaces = {},
				},
			},
		},
		shared = {
			incomingIds = { "sold", "one", "zero" },
			incoming = {
				sold = { {}, nil },
				one = { {}, nil },
				zero = { {}, nil },
			},
			incomingUnreliable = {},
			outgoingIds = { "sold", "one" },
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
