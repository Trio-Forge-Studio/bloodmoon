-- MemoryStoreService: its hash maps and sorted maps, whose items go by themselves. It keeps to what Roblox's documentation
-- says. Queues and counters are absent.

local kind = require("./kind")
local requests = require("./requests")
local stored = require("./stored")

-- 45 days.
local LONGEST_LIFE = 3888000
local LONGEST_KEY = 128
-- 32 KB.
local MOST = 32768
local MOST_ITEMS = 200

local function fail(code: string, text: string): never
	error(`{code}: {text}`, 0)
end

-- What comes first in a sorted map: numbers as sort keys, then texts, then the items without one.
local function rank(sort: any): number
	return if type(sort) == "number" then 1 elseif type(sort) == "string" then 2 else 3
end

-- Whether a comes before b by their sort keys; nil when neither does.
local function is_sorted_before(a: any, b: any): boolean?
	if rank(a) ~= rank(b) then
		return rank(a) < rank(b)
	elseif a == b then
		return nil
	end
	return a < b
end

local function is_before(a: any, b: any): boolean
	local by_sort = is_sorted_before(a.sort, b.sort)
	if by_sort == nil then
		return a.key < b.key
	end
	return by_sort
end

-- parts: instances, clock, cloud, pages, is_server, by_side(text)
return function(parts: any)
	local instances, clock, cloud = parts.instances, parts.clock, parts.cloud

	local function map_of(object: any, called: string): { [string]: any }
		kind.itself(object, called)
		return instances.kept(object).map
	end

	local function find(map: { [string]: any }, key: string): any
		local item = map[key]
		if item and item.till <= clock.date() then
			map[key] = nil
			return nil
		end
		return item
	end

	local function key_of(key: any, called: string): string
		kind.argument(key, "string", 1, called, 2)
		if key == "" or #key > LONGEST_KEY then
			fail("InvalidRequest", `a key has 1 to {LONGEST_KEY} characters`)
		end
		return key
	end

	local function life_of(expiration: any, position: number, called: string): number
		kind.argument(expiration, "number", position, called, 2)
		if not (expiration >= 0 and expiration <= LONGEST_LIFE) then
			fail("InvalidExpirationTime", "The field 'expiration' time must be between 0 and 3,888,000.")
		end
		return expiration
	end

	local function value_of(given: any): any
		local value, size, why = stored.take(given)
		if why then
			fail("InvalidRequest", `Unable to convert value to json. It has {why}`)
		elseif size > MOST then
			fail("ItemValueSizeTooLarge", "Value size exceeds limit (32 KB).")
		end
		return value
	end

	local function sort_of(given: any): any
		if given ~= nil and (type(given) ~= "number" or given ~= given) and type(given) ~= "string" then
			fail("InvalidRequest", "Unable to convert sortKey to a valid number or string.")
		elseif type(given) == "string" and #given > LONGEST_KEY then
			fail("InvalidRequest", `a sort key has at most {LONGEST_KEY} characters`)
		end
		return given
	end

	local function count_of(given: any, position: number, called: string): number
		kind.argument(given, "number", position, called, 2)
		if not requests.is_integer(given) or given < 1 or given > MOST_ITEMS then
			fail("InvalidRequest", `{called} gives 1 to {MOST_ITEMS} items`)
		end
		return given
	end

	-- Those that are still there.
	local function items_of(map: { [string]: any }): { any }
		local items = {}
		for key in table.clone(map) do
			local item = find(map, key)
			if item then
				table.insert(items, { key = key, value = item.value, sort = item.sort })
			end
		end
		table.sort(items, is_before)
		return items
	end

	-- What the two kinds of maps both do. A hash map has no sort keys, and `class` says which one it is.
	for _, class in { "MemoryStoreHashMap", "MemoryStoreSortedMap" } do
		local is_sorted = class == "MemoryStoreSortedMap"

		local function send(called: string, arrive: () -> any): any
			return requests.send(clock, `{class}:{called}`, 0, arrive)
		end

		instances.define(class, {
			methods = {
				GetAsync = function(self: any, given: any): ...any
					local map, key = map_of(self, "GetAsync"), key_of(given, "GetAsync")
					local item = send("GetAsync", function(): any
						return find(map, key)
					end)
					if is_sorted then
						return if item then stored.copy(item.value) else nil, if item then item.sort else nil
					end
					return if item then stored.copy(item.value) else nil
				end,

				SetAsync = function(self: any, given: any, value: any, expiration: any, sort: any): boolean
					local map, key = map_of(self, "SetAsync"), key_of(given, "SetAsync")
					if value == nil then
						error("Argument 2 missing or nil", 0)
					end
					local kept, life = value_of(value), life_of(expiration, 3, "SetAsync")
					local by = if is_sorted then sort_of(sort) else nil
					return send("SetAsync", function(): any
						local was_there = find(map, key) ~= nil
						map[key] = { value = kept, sort = by, till = clock.date() + life }
						return was_there
					end)
				end,

				UpdateAsync = function(self: any, given: any, change: any, expiration: any): ...any
					local map, key = map_of(self, "UpdateAsync"), key_of(given, "UpdateAsync")
					kind.argument(change, "function", 2, "UpdateAsync")
					local life = life_of(expiration, 3, "UpdateAsync")
					local before = send("UpdateAsync", function(): any
						return find(map, key)
					end)
					while true do
						local old = if before then stored.copy(before.value) else nil
						local value, sort
						if is_sorted then
							value, sort =
								requests.transform("UpdateAsync", change, old, if before then before.sort else nil)
						else
							value = requests.transform("UpdateAsync", change, old)
						end
						if value == nil then
							return nil
						end
						local kept, by = value_of(value), if is_sorted then sort_of(sort) else nil
						local is_done = false
						local now = send("UpdateAsync", function(): any
							local now = find(map, key)
							if now == before then
								map[key] = { value = kept, sort = by, till = clock.date() + life }
								is_done = true
							end
							return now
						end)
						if is_done then
							if is_sorted then
								return stored.copy(kept), by
							end
							return stored.copy(kept)
						end
						-- Somebody wrote in between: once more, with what is there now.
						before = now
					end
				end,

				RemoveAsync = function(self: any, given: any)
					local map, key = map_of(self, "RemoveAsync"), key_of(given, "RemoveAsync")
					send("RemoveAsync", function(): any
						map[key] = nil
						return nil
					end)
				end,
			},
		})
	end

	instances.define("MemoryStoreHashMap", {
		methods = {
			ListItemsAsync = function(self: any, count: any): any
				local map, many = map_of(self, "ListItemsAsync"), count_of(count, 1, "ListItemsAsync")
				local function ask(): any
					return requests.send(clock, "MemoryStoreHashMap:ListItemsAsync", 0, function(): any
						return items_of(map)
					end)
				end
				local all = ask()
				return parts.pages("MemoryStoreHashMapPages", all, many, ask, function(item: any): any
					return { key = item.key, value = stored.copy(item.value) }
				end)
			end,
		},
	})

	-- Whether an item is on the asked side of a bound, which itself is not in the range. A bound without a key stands for all
	-- with its sort key.
	local function is_past(item: any, bound: any, is_lower: boolean): boolean
		if bound == nil then
			return true
		end
		local place = { key = bound.key, sort = bound.sortKey }
		if place.key == nil then
			local by_sort = if is_lower
				then is_sorted_before(place.sort, item.sort)
				else is_sorted_before(item.sort, place.sort)
			return by_sort == true
		end
		return if is_lower then is_before(place, item) else is_before(item, place)
	end

	instances.define("MemoryStoreSortedMap", {
		methods = {
			GetSizeAsync = function(self: any): number
				local map = map_of(self, "GetSizeAsync")
				return requests.send(clock, "MemoryStoreSortedMap:GetSizeAsync", 0, function(): any
					return #items_of(map)
				end)
			end,

			GetRangeAsync = function(self: any, direction: any, count: any, lower: any, upper: any): { any }
				local map = map_of(self, "GetRangeAsync")
				kind.argument(direction, "EnumItem", 1, "GetRangeAsync")
				local many = count_of(count, 2, "GetRangeAsync")
				for at, bound in { lower or false, upper or false } do
					if bound then
						kind.check(bound, "table", at + 2, "GetRangeAsync")
					end
				end
				return requests.send(clock, "MemoryStoreSortedMap:GetRangeAsync", 0, function(): any
					local all, found = items_of(map), {}
					local is_down = direction.Name == "Descending"
					for at = if is_down then #all else 1, if is_down then 1 else #all, if is_down then -1 else 1 do
						local item = all[at]
						if #found < many and is_past(item, lower, true) and is_past(item, upper, false) then
							table.insert(
								found,
								{ key = item.key, value = stored.copy(item.value), sortKey = item.sort }
							)
						end
					end
					return found
				end)
			end,
		},
	})

	local objects: { [string]: any } = {}

	local function open(class: string, all: { [string]: any }, called: string): (any, any) -> any
		return function(_: any, name: any): any
			kind.argument(name, "string", 1, called)
			if not parts.is_server then
				fail("InvalidClientAccess", parts.by_side("MemoryStoreService must be called from server."))
			end
			local label = `{class}\n{name}`
			local object = objects[label]
			if not object then
				object = instances.create(class)
				all[name] = all[name] or {}
				instances.kept(object).map = all[name]
				objects[label] = object
			end
			return object
		end
	end

	instances.define("MemoryStoreService", {
		methods = {
			GetHashMap = open("MemoryStoreHashMap", cloud.hash, "GetHashMap"),
			GetSortedMap = open("MemoryStoreSortedMap", cloud.sorted, "GetSortedMap"),
		},
	})
end
