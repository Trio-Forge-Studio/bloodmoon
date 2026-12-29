-- DataStoreService, with its stores in memory. It keeps to what Roblox's documentation says of them, for there is nothing
-- else to compare with: `docs/testing/standins.md` has the list. Errors begin with Roblox's codes.

local kind = require("./kind")
local requests = require("./requests")
local stored = require("./stored")

-- For so long `GetAsync` answers without asking the store.
local CACHE = 4
-- A version goes this long after another took its place.
local KEPT = 30 * 86400
local HOUR = 3600
-- What may wait for its turn at once.
local QUEUE = 30
local LONGEST = 50
-- Stands between a scope and a key. Both may have a slash.
local SPLIT = "\0"
local MOST = 4194304

-- What a server may ask for in a minute, and how much more for each player.
local LIMITS: { [string]: { number } } = {
	StandardRead = { 60, 40 },
	StandardWrite = { 60, 40 },
	StandardList = { 5, 2 },
	StandardRemove = { 60, 40 },
	OrderedRead = { 60, 40 },
	OrderedWrite = { 30, 5 },
	OrderedList = { 5, 2 },
	OrderedRemove = { 30, 5 },
}
-- The names these had before.
local OLD: { [string]: { string } } = {
	GetAsync = { "StandardRead" },
	SetIncrementAsync = { "StandardWrite" },
	UpdateAsync = { "StandardRead", "StandardWrite" },
	GetSortedAsync = { "OrderedList" },
	SetIncrementSortedAsync = { "OrderedWrite" },
	ListAsync = { "StandardList" },
	GetVersionAsync = { "StandardRead" },
}
-- Of an error when too many wait already.
local DROPPED: { [string]: number } = {
	GetAsync = 301,
	SetAsync = 302,
	IncrementAsync = 303,
	UpdateAsync = 304,
	GetSortedAsync = 305,
	RemoveAsync = 306,
}

local function fail(code: number, text: string): never
	error(`{code}: {text}`, 0)
end

local function to_milliseconds(seconds: number): number
	return math.floor(seconds * 1000 + 1e-3)
end

-- parts: instances, clock, cloud, pages, is_server(), by_side(text), player_count()
return function(parts: any)
	local instances, clock, cloud = parts.instances, parts.clock, parts.cloud

	-- Requests --------------------------------------------------------------------------------------------------------

	-- What is left of each limit; below 0 there are requests that wait. `turns` has when each of those gets its turn.
	type Budget = { left: number, at: number, turns: { number } }
	local budgets: { [string]: Budget } = {}

	local function limit_of(name: string): number
		return LIMITS[name][1] + LIMITS[name][2] * parts.player_count()
	end

	-- It comes back evenly over the minute.
	local function budget_of(name: string): Budget
		local limit, now = limit_of(name), clock.now()
		local budget = budgets[name]
		if not budget then
			budget = { left = limit, at = now, turns = {} }
			budgets[name] = budget
		end
		budget.left = math.min(limit, budget.left + (now - budget.at) * limit / 60)
		budget.at = now
		-- They are in the order of their turns.
		while budget.turns[1] and budget.turns[1] <= now do
			table.remove(budget.turns, 1)
		end
		return budget
	end

	-- Takes a place for a request, and gives how many seconds it has to wait for it.
	local function reserve(names: { string }, called: string, count: number?): number
		local many, wait = count or 1, 0
		for _, name in names do
			if #budget_of(name).turns >= QUEUE then
				fail(DROPPED[called] or 301, `{called} request dropped. Request was throttled but queue was full.`)
			end
		end
		for _, name in names do
			local budget = budgets[name]
			budget.left -= many
			local own = -budget.left * 60 / limit_of(name)
			if own > 0 then
				table.insert(budget.turns, clock.now() + own)
			end
			wait = math.max(wait, own)
		end
		return wait
	end

	local function send(names: { string }, called: string, arrive: () -> any, count: number?): any
		return requests.send(clock, `DataStore:{called}`, reserve(names, called, count), arrive)
	end

	-- What is stored -----------------------------------------------------------------------------------------------------

	type Store = {
		-- By the scope and the key, with SPLIT between them.
		data: { [string]: { any } },
		name: string,
		is_ordered: boolean,
		-- nil when keys are written with theirs.
		scope: string?,
		cache: { [string]: { till: number, version: any } },
	}

	local function store_of(object: any, called: string): Store
		kind.itself(object, called)
		return instances.kept(object).store
	end

	-- The versions that are still there.
	local function versions_of(data: { [string]: { any } }, key: string): { any }
		local versions = data[key]
		if not versions then
			return {}
		end
		local limit = clock.date() - KEPT
		for at = #versions, 1, -1 do
			local version = versions[at]
			-- One that says that the key was removed goes as long after the removal.
			local gone = if version.value == nil then version.at else version.ended
			if gone and gone <= limit then
				table.remove(versions, at)
			end
		end
		if #versions == 0 then
			data[key] = nil
		end
		return versions
	end

	-- The last version, also one that says that the key was removed.
	local function last_of(store: Store, key: string): any
		local versions = store.data[key]
		return if versions then versions[#versions] else nil
	end

	local function put(store: Store, key: string, value: any, users: { number }, metadata: { [string]: any }): any
		local now = clock.date()
		local versions = versions_of(store.data, key)
		store.data[key] = versions
		if not store.is_ordered then
			cloud.born[store.name] = cloud.born[store.name] or now
		end
		local last = versions[#versions]
		if last then
			last.ended = now
		end
		local is_there = last ~= nil and last.value ~= nil
		cloud.count += 1
		local version = {
			id = string.format("%016X.%010X.%016X.01", to_milliseconds(now), cloud.count, to_milliseconds(now)),
			value = value,
			created = if is_there then last.created else now,
			at = now,
			users = users,
			metadata = metadata,
		}
		-- The first write of each hour keeps what was before; those after it write over each other. A removal keeps it too.
		local is_over = is_there and value ~= nil and last.at // HOUR == now // HOUR
		versions[if is_over or store.is_ordered then math.max(#versions, 1) else #versions + 1] = version
		return version
	end

	local function remember(store: Store, key: string, version: any)
		store.cache[key] = { till = clock.now() + CACHE, version = version }
	end

	local function info_of(version: any): any
		local info = instances.create("DataStoreKeyInfo")
		instances.set_quiet(info, "Version", version.id)
		instances.set_quiet(info, "CreatedTime", to_milliseconds(version.created))
		instances.set_quiet(info, "UpdatedTime", to_milliseconds(version.at))
		instances.kept(info).version = version
		return info
	end

	-- What a program gets of a version: a value of its own, and the info, which ordered stores have none of.
	local function answer(store: Store, version: any): (any, any)
		if not version or version.value == nil then
			return nil, nil
		end
		return stored.copy(version.value), if store.is_ordered then nil else info_of(version)
	end

	-- What a program gives --------------------------------------------------------------------------------------------------

	local function check_name(name: any, what: string, position: number, called: string)
		kind.argument(name, "string", position, called, 2)
		if name == "" then
			error(`The {what} given to {called} can't be empty.`, 0)
		elseif #name > LONGEST then
			error(`The {what} given to {called} exceeds the {LONGEST} character limit.`, 0)
		end
	end

	local function key_of(store: Store, given: any, called: string): string
		-- Roblox makes a text of a number, as of `player.UserId`.
		local key: any = if type(given) == "number" then tostring(given) else given
		kind.argument(key, "string", 1, called, 2)
		local scope, name = store.scope, key
		if not scope then
			scope, name = string.match(key, "^([^/]+)/(.*)$")
			if not scope then
				error(`With AllScopes a key is written as scope/key, and "{key}" has no scope.`, 0)
			end
			check_name(scope, "scope", 1, called)
		end
		if name == "" then
			fail(101, "Key name can't be empty.")
		elseif #name > LONGEST then
			fail(102, `Key name exceeds the {LONGEST} character limit.`)
		end
		return scope .. SPLIT .. name
	end

	local function value_of(store: Store, given: any): any
		if store.is_ordered then
			if not requests.is_integer(given) then
				local found = if type(given) == "number" then "a number that is not an integer" else kind.typeof(given)
				fail(103, `Can't allow {found} in OrderedDataStore.`)
			end
			return given
		end
		local value, size, why = stored.take(given)
		if why then
			fail(104, `Can't store {why} in DataStore.`)
		elseif size > MOST then
			fail(105, `Serialized value exceeds {MOST} limit.`)
		end
		return value
	end

	local function users_of(given: any): { number }
		if given == nil then
			return {}
		elseif type(given) ~= "table" then
			fail(513, "Attribute userId format is invalid.")
		end
		for _, id in given do
			if type(id) ~= "number" then
				fail(513, "Attribute userId format is invalid.")
			end
		end
		return table.clone(given)
	end

	local function metadata_of(given: any): { [string]: any }
		if given == nil then
			return {}
		elseif type(given) ~= "table" or kind.typeof(given) ~= "table" then
			fail(513, "Attribute metadata format is invalid.")
		end
		local size = 0
		for name, value in given do
			if
				type(name) ~= "string"
				or not (type(value) == "string" or type(value) == "number" or type(value) == "boolean")
				or not utf8.len(name)
				or type(value) == "string" and not utf8.len(value)
			then
				fail(513, "Attribute metadata format is invalid.")
			end
			local long = #tostring(value)
			if #name > 50 or long > 250 then
				fail(511, `Metadata attribute size exceeds {if #name > 50 then 50 else 250} limit.`)
			end
			size += #name + long
		end
		if size > 300 then
			fail(511, "Metadata attribute size exceeds 300 limit.")
		end
		return table.clone(given)
	end

	local function metadata_in(options: any, position: number, called: string): { [string]: any }
		if options == nil then
			return {}
		end
		kind.check(options, "Instance", position, called, 2)
		return instances.kept(options).metadata or {}
	end

	-- Pages and lists ---------------------------------------------------------------------------------------------------------

	local function page_size(given: any, usual: number, called: string, position: number): number
		if given == nil or given == 0 then
			return usual
		end
		kind.check(given, "number", position, called, 2)
		if not requests.is_integer(given) or given < 1 then
			error(`The page size of {called} must be a positive integer.`, 0)
		end
		return given
	end

	local function sorted_keys(map: { [string]: any }): { string }
		local keys = {}
		for key in map do
			table.insert(keys, key)
		end
		table.sort(keys)
		return keys
	end

	-- An object with these properties.
	local function row(class: string, values: { [string]: any }): any
		local made = instances.create(class)
		for name, value in values do
			instances.set_quiet(made, name, value)
		end
		return made
	end

	-- What both kinds of stores do ---------------------------------------------------------------------------------------------

	local function limits(store: Store, ...: string): { string }
		local names = {}
		for _, name in { ... } do
			table.insert(names, (if store.is_ordered then "Ordered" else "Standard") .. name)
		end
		return names
	end

	instances.define("GlobalDataStore", {
		methods = {
			GetAsync = function(self: any, given: any, options: any): (any, any)
				local store = store_of(self, "GetAsync")
				local key = key_of(store, given, "GetAsync")
				local is_cached = true
				if options ~= nil then
					kind.check(options, "Instance", 2, "GetAsync")
					is_cached = options.UseCache
				end
				local known = store.cache[key]
				if is_cached and known and known.till > clock.now() then
					return answer(store, known.version)
				end
				return answer(
					store,
					send(limits(store, "Read"), "GetAsync", function(): any
						local version = last_of(store, key)
						remember(store, key, version)
						return version
					end)
				)
			end,

			SetAsync = function(self: any, given: any, value: any, users: any, options: any): any
				local store = store_of(self, "SetAsync")
				local key = key_of(store, given, "SetAsync")
				if value == nil then
					error("Argument 2 missing or nil", 0)
				end
				local kept, ids = value_of(store, value), users_of(users)
				local metadata = metadata_in(options, 4, "SetAsync")
				local version = send(limits(store, "Write"), "SetAsync", function(): any
					local version = put(store, key, kept, ids, metadata)
					remember(store, key, version)
					return version
				end)
				return if store.is_ordered then nil else version.id
			end,

			UpdateAsync = function(self: any, given: any, change: any): (any, any)
				local store = store_of(self, "UpdateAsync")
				local key = key_of(store, given, "UpdateAsync")
				kind.argument(change, "function", 2, "UpdateAsync")
				local before = send(limits(store, "Read", "Write"), "UpdateAsync", function(): any
					return last_of(store, key)
				end)
				while true do
					local value, users, metadata = requests.transform("UpdateAsync", change, answer(store, before))
					if value == nil then
						return nil, nil
					end
					local kept, ids, more = value_of(store, value), users_of(users), metadata_of(metadata)
					local made: any = nil
					local now = requests.send(clock, "DataStore:UpdateAsync", 0, function(): any
						local now = last_of(store, key)
						if now == before then
							made = put(store, key, kept, ids, more)
							remember(store, key, made)
						end
						return now
					end)
					if made then
						return answer(store, made)
					end
					-- Somebody wrote in between: once more, with what is there now.
					before = now
				end
			end,

			IncrementAsync = function(self: any, given: any, delta: any, users: any, options: any): (any, any)
				local store = store_of(self, "IncrementAsync")
				local key = key_of(store, given, "IncrementAsync")
				local more = if delta == nil then 1 else delta
				kind.check(more, "number", 2, "IncrementAsync")
				if not requests.is_integer(more) then
					error("IncrementAsync adds integers only.", 0)
				end
				local ids, metadata = users_of(users), metadata_in(options, 4, "IncrementAsync")
				local version = send(limits(store, "Write"), "IncrementAsync", function(): any
					local last = last_of(store, key)
					local value = if last and last.value ~= nil then last.value else 0
					if not requests.is_integer(value) then
						return nil
					end
					local version = put(store, key, value + more, ids, metadata)
					remember(store, key, version)
					return version
				end)
				if not version then
					error("IncrementAsync needs a key whose value is an integer.", 0)
				end
				return answer(store, version)
			end,

			RemoveAsync = function(self: any, given: any): (any, any)
				local store = store_of(self, "RemoveAsync")
				local key = key_of(store, given, "RemoveAsync")
				return answer(
					store,
					send(limits(store, "Remove"), "RemoveAsync", function(): any
						local last = last_of(store, key)
						if last and last.value ~= nil then
							local gone = put(store, key, nil, {}, {})
							remember(store, key, gone)
						else
							remember(store, key, nil)
						end
						return last
					end)
				)
			end,

			BatchGetAsync = function(self: any, given: any): { [string]: any }
				local store = store_of(self, "BatchGetAsync")
				if not store.is_ordered then
					error("BatchGetAsync is only supported on OrderedDataStore.", 0)
				end
				kind.argument(given, "table", 1, "BatchGetAsync")
				if #given < 1 or #given > 100 then
					error("BatchGetAsync takes 1 to 100 keys.", 0)
				end
				local keys = {}
				for _, key in given do
					keys[key] = key_of(store, key, "BatchGetAsync")
				end
				return send(limits(store, "Read"), "BatchGetAsync", function(): any
					local found = {}
					for name, key in keys do
						local last = last_of(store, key)
						if last and last.value ~= nil then
							found[name] = { value = last.value }
						end
					end
					return found
				end, #given)
			end,
		},
	})

	-- Versions and lists -------------------------------------------------------------------------------------------------------

	instances.define("DataStore", {
		methods = {
			GetVersionAsync = function(self: any, given: any, id: any): (any, any)
				local store = store_of(self, "GetVersionAsync")
				local key = key_of(store, given, "GetVersionAsync")
				kind.argument(id, "string", 2, "GetVersionAsync")
				return answer(
					store,
					send({ "StandardRead" }, "GetVersionAsync", function(): any
						for _, version in versions_of(store.data, key) do
							if version.id == id then
								return version
							end
						end
						return nil
					end)
				)
			end,

			GetVersionAtTimeAsync = function(self: any, given: any, time: any): (any, any)
				local store = store_of(self, "GetVersionAtTimeAsync")
				local key = key_of(store, given, "GetVersionAtTimeAsync")
				kind.argument(time, "number", 2, "GetVersionAtTimeAsync")
				if time <= 0 then
					error("The time given to GetVersionAtTimeAsync must be greater than zero.", 0)
				elseif time > to_milliseconds(clock.date() + 600) then
					error("The time given to GetVersionAtTimeAsync must not be more than ten minutes in the future.", 0)
				end
				return answer(
					store,
					send({ "StandardRead" }, "GetVersionAtTimeAsync", function(): any
						local found = nil
						for _, version in versions_of(store.data, key) do
							-- One that was written over within its hour is gone, and nothing stands for it.
							local is_over = version.ended and to_milliseconds(version.ended) <= time
							if to_milliseconds(version.at) <= time and not is_over then
								found = version
							end
						end
						return found
					end)
				)
			end,

			ListVersionsAsync = function(self: any, given: any, direction: any, from: any, till: any, size: any): any
				local store = store_of(self, "ListVersionsAsync")
				local key = key_of(store, given, "ListVersionsAsync")
				if direction ~= nil then
					kind.check(direction, "EnumItem", 2, "ListVersionsAsync")
				end
				local least, most = from or 0, if till and till > 0 then till else math.huge
				kind.check(least, "number", 3, "ListVersionsAsync")
				local many = page_size(size, 1024, "ListVersionsAsync", 5)
				local all = send({ "StandardList" }, "ListVersionsAsync", function(): any
					local found = {}
					for _, version in versions_of(store.data, key) do
						local at = to_milliseconds(version.at)
						if at >= least and at <= most then
							table.insert(
								found,
								if direction and direction.Name == "Descending" then 1 else #found + 1,
								version
							)
						end
					end
					return found
				end)
				return parts.pages("DataStoreVersionPages", all, many, function()
					send({ "StandardList" }, "ListVersionsAsync", function() end)
				end, function(version: any): any
					return row("DataStoreObjectVersionInfo", {
						Version = version.id,
						CreatedTime = to_milliseconds(version.at),
						IsDeleted = version.value == nil,
					})
				end)
			end,

			ListKeysAsync = function(self: any, prefix: any, size: any, cursor: any, without_deleted: any): any
				local store = store_of(self, "ListKeysAsync")
				local begin = if prefix == nil then "" else prefix
				kind.check(begin, "string", 1, "ListKeysAsync")
				local many = page_size(size, 50, "ListKeysAsync", 2)
				local scope = if store.scope then store.scope .. SPLIT else ""
				local all = send({ "StandardList" }, "ListKeysAsync", function(): any
					local found = {}
					for _, key in sorted_keys(store.data) do
						local versions = versions_of(store.data, key)
						local name = string.gsub(string.sub(key, #scope + 1), SPLIT, "/")
						if
							#versions > 0
							and string.sub(key, 1, #scope) == scope
							and string.sub(name, 1, #begin) == begin
							and (cursor == nil or cursor == "" or name > cursor)
						then
							table.insert(found, {
								name = name,
								is_left_out = without_deleted and versions[#versions].value == nil,
							})
						end
					end
					table.sort(found, function(a, b): boolean
						return a.name < b.name
					end)
					return found
				end)
				return parts.pages("DataStoreKeyPages", all, many, function()
					send({ "StandardList" }, "ListKeysAsync", function() end)
				end, function(one: any): any
					return row("DataStoreKey", { KeyName = one.name })
				end, function(one: any): string
					return one.name
				end)
			end,
		},
	})

	instances.define("OrderedDataStore", {
		methods = {
			GetSortedAsync = function(self: any, is_ascending: any, size: any, least: any, most: any): any
				local store = store_of(self, "GetSortedAsync")
				kind.argument(is_ascending, "boolean", 1, "GetSortedAsync")
				local many = if size == nil then 50 else size
				if not requests.is_integer(many) or many < 1 or many > 100 then
					fail(106, "PageSize must be within a predefined range.")
				elseif most ~= nil and not requests.is_integer(most) then
					fail(106, "MaxValue must be an integer.")
				elseif least ~= nil and not requests.is_integer(least) then
					fail(106, "MinValue must be an integer.")
				elseif least ~= nil and most ~= nil and least > most then
					fail(107, "MaxValue must be greater than or equal to MinValue.")
				end
				local scope = store.scope .. SPLIT
				local all = send({ "OrderedList" }, "GetSortedAsync", function(): any
					local found = {}
					for key, versions in store.data do
						local value = versions[#versions].value
						if
							value ~= nil
							and string.sub(key, 1, #scope) == scope
							and value >= (least or -math.huge)
							and value <= (most or math.huge)
						then
							table.insert(found, { key = string.sub(key, #scope + 1), value = value })
						end
					end
					-- Of two with the same value Roblox does not say which comes first.
					table.sort(found, function(a, b): boolean
						if a.value == b.value then
							return a.key < b.key
						end
						return (a.value < b.value) == is_ascending
					end)
					return found
				end)
				return parts.pages("DataStorePages", all, many, function()
					send({ "OrderedList" }, "GetSortedAsync", function() end)
				end, table.clone)
			end,
		},
	})

	-- The objects around it -------------------------------------------------------------------------------------------------------

	instances.define("DataStoreKeyInfo", {
		methods = {
			GetUserIds = function(self: any): { number }
				kind.itself(self, "GetUserIds")
				return table.clone(instances.kept(self).version.users)
			end,
			GetMetadata = function(self: any): { [string]: any }
				kind.itself(self, "GetMetadata")
				return table.clone(instances.kept(self).version.metadata)
			end,
		},
	})
	for _, class in { "DataStoreSetOptions", "DataStoreIncrementOptions" } do
		instances.define(class, {
			methods = {
				SetMetadata = function(self: any, given: any)
					kind.itself(self, "SetMetadata")
					kind.argument(given, "table", 1, "SetMetadata")
					instances.kept(self).metadata = metadata_of(given)
				end,
				GetMetadata = function(self: any): { [string]: any }
					kind.itself(self, "GetMetadata")
					return table.clone(instances.kept(self).metadata or {})
				end,
			},
		})
	end

	-- The service ------------------------------------------------------------------------------------------------------------------

	local objects: { [string]: any } = {}

	-- Roblox's own text, as Studio 0.751 has it, and it fails as soon as a store is opened.
	local function only_server()
		if not parts.is_server() then
			error(parts.by_side("DataStore can't be accessed from client"), 0)
		end
	end

	local function open(is_ordered: boolean, name: string, scope: string?): any
		only_server()
		local label = table.concat({ tostring(is_ordered), name, scope or "" }, SPLIT)
		local object = objects[label]
		if not object then
			object = instances.create(if is_ordered then "OrderedDataStore" else "DataStore")
			local all = if is_ordered then cloud.ordered else cloud.standard
			all[name] = all[name] or {}
			instances.kept(object).store =
				{ data = all[name], name = name, is_ordered = is_ordered, scope = scope, cache = {} }
			objects[label] = object
		end
		return object
	end

	instances.define("DataStoreService", {
		methods = {
			GetDataStore = function(_: any, name: any, scope: any, options: any): any
				check_name(name, "name", 1, "GetDataStore")
				if options ~= nil then
					kind.check(options, "Instance", 3, "GetDataStore")
					if options.AllScopes then
						if scope ~= nil and scope ~= "" then
							error("With AllScopes the scope given to GetDataStore must be an empty string.", 0)
						end
						return open(false, name, nil)
					end
				end
				if scope ~= nil then
					check_name(scope, "scope", 2, "GetDataStore")
				end
				return open(false, name, scope or "global")
			end,

			GetGlobalDataStore = function(): any
				-- It has no name, so the list of the stores leaves it out.
				return open(false, "", "u")
			end,

			GetOrderedDataStore = function(_: any, name: any, scope: any): any
				check_name(name, "name", 1, "GetOrderedDataStore")
				if scope ~= nil then
					check_name(scope, "scope", 2, "GetOrderedDataStore")
				end
				return open(true, name, scope or "global")
			end,

			GetRequestBudgetForRequestType = function(_: any, item: any): number
				kind.argument(item, "EnumItem", 1, "GetRequestBudgetForRequestType")
				if item.Name == "OrderedList" then
					-- Roblox says so; the older GetSortedAsync tells what is left.
					return 0
				end
				local least = math.huge
				for _, name in OLD[item.Name] or { item.Name } do
					if not LIMITS[name] then
						error(`bloodmoon test has no budget for Enum.DataStoreRequestType.{item.Name}`, 0)
					end
					least = math.min(least, budget_of(name).left)
				end
				return math.max(0, math.floor(least + 1e-6))
			end,

			ListDataStoresAsync = function(_: any, prefix: any, size: any, cursor: any): any
				only_server()
				local begin = if prefix == nil then "" else prefix
				kind.check(begin, "string", 1, "ListDataStoresAsync")
				local many = page_size(size, 32, "ListDataStoresAsync", 2)
				local all = send({ "StandardList" }, "ListDataStoresAsync", function(): any
					local found = {}
					for _, name in sorted_keys(cloud.standard) do
						local data, updated = cloud.standard[name], 0
						for _, key in sorted_keys(data) do
							local versions = versions_of(data, key)
							if #versions > 0 then
								updated = math.max(updated, versions[#versions].at)
							end
						end
						if
							updated > 0
							and name ~= ""
							and string.sub(name, 1, #begin) == begin
							and (cursor == nil or cursor == "" or name > cursor)
						then
							table.insert(found, { name = name, created = cloud.born[name], updated = updated })
						end
					end
					return found
				end)
				return parts.pages("DataStoreListingPages", all, many, function()
					send({ "StandardList" }, "ListDataStoresAsync", function() end)
				end, function(one: any): any
					return row("DataStoreInfo", {
						DataStoreName = one.name,
						CreatedTime = to_milliseconds(one.created),
						UpdatedTime = to_milliseconds(one.updated),
					})
				end, function(one: any): string
					return one.name
				end)
			end,
		},
	})
end
