-- What the servers of a game share: its data stores and its memory stores, which outlive each of them. A world without one
-- given has one of its own, so every spec file begins with empty stores.
--
-- Here is only what is kept. How it is asked for is in `datastore.luau` and `memorystore.luau`.

-- One version of a key. A write makes a new one and never changes what one holds, so two are the same only when nobody wrote.
export type Version = {
	id: string,
	-- nil when the key was removed.
	value: any,
	-- Seconds since 1970: when the key came, and when this version did.
	created: number,
	at: number,
	-- When another one took its place.
	ended: number?,
	users: { number },
	metadata: { [string]: any },
}

export type Item = { value: any, sort: any, till: number }

export type Cloud = {
	-- By the name of the store, then by the scope and the key; the oldest version first.
	standard: { [string]: { [string]: { Version } } },
	ordered: { [string]: { [string]: { Version } } },
	-- When each store got its first key, in seconds since 1970.
	born: { [string]: number },
	-- By the name of the map, then by key.
	hash: { [string]: { [string]: Item } },
	sorted: { [string]: { [string]: Item } },
	-- How many versions there were.
	count: number,
}

return function(): Cloud
	return { standard = {}, ordered = {}, born = {}, hash = {}, sorted = {}, count = 0 }
end
