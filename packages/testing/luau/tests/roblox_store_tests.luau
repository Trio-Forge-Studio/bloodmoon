-- DataStoreService and MemoryStoreService: a test for each rule of Roblox's documentation that they keep to.

local help = require("./roblox_world")
local make_cloud = require("../roblox/cloud")

local same, list, raises = help.same, help.list, help.raises
local tests = {}

local function data(world: any): any
	return world.env.game:GetService("DataStoreService")
end

local function memory(world: any): any
	return world.env.game:GetService("MemoryStoreService")
end

-- Runs `work` as a script does, and fails with its error or when it never ends.
local function play(world: any, work: () -> (), seconds: number?)
	local thrown = nil
	local how = help.run(world, function()
		local ok, why = pcall(work)
		if not ok then
			thrown = why
		end
	end, seconds)
	if thrown then
		error(thrown, 0)
	end
	same(how, "done")
end

-- Two servers of one game. Each has a clock of its own here.
local function two(): (any, any)
	local cloud = make_cloud()
	return help.world(false, { cloud = cloud }), help.world(false, { cloud = cloud })
end

-- Data stores ------------------------------------------------------------------------------------------------------------

tests["what was set is there, for each world its own"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetDataStore("Coins")
		same(store:GetAsync("Player_1"), nil)
		local id = store:SetAsync("Player_1", { coins = 5, pets = { "cat", "dog" } })
		local value, info = store:GetAsync("Player_1")
		same(value.coins, 5)
		list(value.pets, "cat dog")
		same(info.Version, id)
		same(info.CreatedTime, 1_700_000_000_200)
		same(info.ClassName, "DataStoreKeyInfo")
		same(info.Parent, nil)
	end)
	local other = help.world()
	play(other, function()
		same(data(other):GetDataStore("Coins"):GetAsync("Player_1"), nil)
	end)
end

tests["a request takes time, and an answer from the cache none"] = function()
	local world = help.world()
	play(world, function()
		local store, time = data(world):GetDataStore("Coins"), world.env.time
		local before = time()
		store:SetAsync("a", 1)
		help.near(time() - before, 0.1, 0.02)
		before = time()
		store:UpdateAsync("a", function(old)
			return old + 1
		end)
		help.near(time() - before, 0.2, 0.04)
		before = time()
		same(store:GetAsync("a"), 2)
		same(time(), before)
	end)
end

tests["a request that was sent arrives without the thread that sent it"] = function()
	local world = help.world()
	play(world, function()
		local store, task = data(world):GetDataStore("Coins"), world.env.task
		local thread = task.spawn(function()
			store:SetAsync("a", 1)
			error("never comes here")
		end)
		task.cancel(thread)
		task.wait(1)
		same(store:GetAsync("a"), 1)
	end)
	same(#world.thrown, 0)
end

tests["the same store is the same object"] = function()
	local world = help.world()
	local service = data(world)
	same(service:GetDataStore("a"), service:GetDataStore("a", "global"))
	same(service:GetDataStore("a") ~= service:GetDataStore("a", "other"), true)
	same(service:GetDataStore("a") ~= service:GetOrderedDataStore("a"), true)
	same(service:GetOrderedDataStore("a"), service:GetOrderedDataStore("a"))
	same(service:GetGlobalDataStore(), service:GetGlobalDataStore())
	same(service:GetDataStore("a").ClassName, "DataStore")
	same(service:GetDataStore("a"):IsA("GlobalDataStore"), true)
end

tests["values are copied, both ways"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetDataStore("Players")
		local mine = { coins = 1, bag = { size = 2 } }
		store:SetAsync("a", mine)
		mine.bag.size = 99
		local first = store:GetAsync("a")
		same(first.bag.size, 2)
		first.bag.size = 98
		same(store:GetAsync("a").bag.size, 2)
		local kept: any = nil
		local given = store:UpdateAsync("a", function(old)
			old.bag.size = 3
			kept = old
			return old
		end)
		kept.bag.size = 97
		same(given.bag.size, 3)
		given.bag.size = 96
		same(store:GetAsync("a").bag.size, 3)
		local bytes = buffer.fromstring("ab")
		store:SetAsync("b", { bytes = bytes })
		buffer.writestring(bytes, 0, "xy")
		same(buffer.tostring(store:GetAsync("b").bytes), "ab")
	end)
end

tests["a value becomes what JSON makes of it"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetDataStore("Players")
		store:SetAsync("numbers", { [5] = "five" })
		same(store:GetAsync("numbers")["5"], "five")
		store:SetAsync("mixed", { "one", name = "lost" })
		same(store:GetAsync("mixed").name, nil)
		same(store:GetAsync("mixed")[1], "one")
		store:SetAsync("meta", setmetatable({ a = 1 }, { __index = { b = 2 } }))
		same(store:GetAsync("meta").b, nil)
		store:SetAsync("no", false)
		same(store:GetAsync("no"), false)
	end)
end

tests["what cannot be stored is an error, before anything is sent"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetDataStore("Players")
		raises(function()
			store:SetAsync("a", function() end)
		end, "104: Can't store function in DataStore.")
		raises(function()
			store:SetAsync("a", { home = world.env.workspace })
		end, "104: Can't store Workspace in DataStore.")
		raises(function()
			store:SetAsync("a", { at = world.env.Vector3.zero })
		end, "104: Can't store Vector3 in DataStore.")
		raises(function()
			store:SetAsync("a", "\255")
		end, "104: Can't store a string that is not UTF-8 in DataStore.")
		raises(function()
			local loop: any = {}
			loop.loop = loop
			store:SetAsync("a", loop)
		end, "104: Can't store a table that holds itself in DataStore.")
		raises(function()
			store:SetAsync("a", nil)
		end, "Argument 2 missing or nil")
		raises(function()
			store:UpdateAsync("a", function()
				return { run = print }
			end)
		end, "104: Can't store function in DataStore.")
		same(store:GetAsync("a"), nil)
	end)
end

tests["a value has at most 4,194,304 characters"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetDataStore("Players")
		-- Two of them are the quotes.
		store:SetAsync("a", string.rep("x", 4194302))
		raises(function()
			store:SetAsync("a", string.rep("x", 4194303))
		end, "105: Serialized value exceeds 4194304 limit.")
	end)
end

tests["the size is that of the JSON"] = function()
	local stored = require("../roblox/stored")
	local json = require("../roblox/json")
	for _, value in
		{
			{ 1, 2, 3 },
			{},
			{ a = 1, b = { true, false }, c = 'x\n"\1' },
			{ -5, 1.5, 0, 123456, 1e300 },
			"é",
			{ [7] = { { {} } } },
			{ 1 / 0, -1 / 0 },
		} :: { any }
	do
		local _, size = stored.take(value)
		same(size, #json.encode(value))
	end
end

tests["names and keys have limits"] = function()
	local world = help.world()
	local service, long = data(world), string.rep("x", 51)
	raises(function()
		service:GetDataStore("")
	end, "can't be empty")
	raises(function()
		service:GetDataStore(long)
	end, "exceeds the 50 character limit")
	raises(function()
		service:GetDataStore("a", long)
	end, "exceeds the 50 character limit")
	play(world, function()
		local store = service:GetDataStore("a")
		raises(function()
			store:GetAsync("")
		end, "101: Key name can't be empty.")
		raises(function()
			store:SetAsync(long, 1)
		end, "102: Key name exceeds the 50 character limit.")
		store:SetAsync(string.rep("x", 50), 1)
		-- As of `player.UserId`.
		store:SetAsync(12, "twelve")
		same(store:GetAsync("12"), "twelve")
	end)
end

tests["GetAsync answers from the cache for 4 seconds"] = function()
	local a, b = two()
	local mine, theirs = data(a):GetDataStore("Coins"), data(b):GetDataStore("Coins")
	play(a, function()
		mine:SetAsync("k", 1)
	end)
	play(b, function()
		theirs:SetAsync("k", 2)
	end)
	play(a, function()
		same(mine:GetAsync("k"), 1)
		local options = a.env.Instance.new("DataStoreGetOptions")
		options.UseCache = false
		same(mine:GetAsync("k", options), 2)
		same(mine:GetAsync("k"), 2)
	end)
	play(b, function()
		theirs:SetAsync("k", 3)
	end)
	play(a, function()
		a.env.task.wait(3)
		same(mine:GetAsync("k"), 2)
		a.env.task.wait(1.1)
		same(mine:GetAsync("k"), 3)
	end)
end

tests["each object has a cache of its own"] = function()
	local world = help.world()
	play(world, function()
		local options = world.env.Instance.new("DataStoreOptions")
		options.AllScopes = true
		local one, all = data(world):GetDataStore("a", "pets"), data(world):GetDataStore("a", "", options)
		one:SetAsync("k", 1)
		same(all:GetAsync("pets/k"), 1)
		one:SetAsync("k", 2)
		same(all:GetAsync("pets/k"), 1)
	end)
end

tests["UpdateAsync calls its function again when another server wrote in between"] = function()
	local a, b = two()
	local mine, theirs = data(a):GetDataStore("Coins"), data(b):GetDataStore("Coins")
	play(a, function()
		mine:SetAsync("k", 10)
		local seen = {}
		local value = mine:UpdateAsync("k", function(old)
			table.insert(seen, old)
			if #seen < 3 then
				play(b, function()
					theirs:SetAsync("k", old * 2)
				end)
			end
			return old + 1
		end)
		list(seen, "10 20 40")
		same(value, 41)
	end)
	play(b, function()
		b.env.task.wait(5)
		same(theirs:GetAsync("k"), 41)
	end)
end

tests["also when it did so with a key that was not there"] = function()
	local a, b = two()
	play(a, function()
		local seen = {}
		data(a):GetDataStore("Coins"):UpdateAsync("k", function(old)
			table.insert(seen, tostring(old))
			if #seen == 1 then
				play(b, function()
					data(b):GetDataStore("Coins"):SetAsync("k", 1)
				end)
			end
			return 2
		end)
		list(seen, "nil 1")
	end)
end

tests["UpdateAsync writes nothing when its function gives nil"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetDataStore("Coins")
		local id = store:SetAsync("k", 1)
		same(
			store:UpdateAsync("k", function()
				return nil
			end),
			nil
		)
		local value, info = store:GetAsync("k")
		same(value, 1)
		same(info.Version, id)
	end)
end

tests["the function of UpdateAsync may not wait"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetDataStore("Coins")
		raises(function()
			store:UpdateAsync("k", function()
				world.env.task.wait()
				return 1
			end)
		end, "may not wait")
		raises(function()
			store:UpdateAsync("k", function()
				error("my own", 0)
			end)
		end, "my own")
		same(store:GetAsync("k"), nil)
	end)
	same(#world.thrown, 0)
end

tests["user ids and metadata stay only when they are given again"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetDataStore("Coins")
		local options = world.env.Instance.new("DataStoreSetOptions")
		options:SetMetadata({ element = "fire" })
		same(options:GetMetadata().element, "fire")
		store:SetAsync("k", 1, { 12, 13 }, options)
		local _, info = store:GetAsync("k")
		list(info:GetUserIds(), "12 13")
		same(info:GetMetadata().element, "fire")
		local _, kept = store:UpdateAsync("k", function(old, known)
			return old, known:GetUserIds(), known:GetMetadata()
		end)
		list(kept:GetUserIds(), "12 13")
		same(kept:GetMetadata().element, "fire")
		local _, gone = store:UpdateAsync("k", function(old)
			return old
		end)
		same(#gone:GetUserIds(), 0)
		same(next(gone:GetMetadata()), nil)
		store:UpdateAsync("new", function(old, known)
			same(old, nil)
			same(known, nil)
			return 1
		end)
	end)
end

tests["metadata has limits"] = function()
	local world = help.world()
	local options = world.env.Instance.new("DataStoreSetOptions")
	options:SetMetadata({ [string.rep("k", 50)] = string.rep("v", 250) })
	raises(function()
		options:SetMetadata({ [string.rep("k", 51)] = "v" })
	end, "511: Metadata attribute size exceeds 50 limit.")
	raises(function()
		options:SetMetadata({ k = string.rep("v", 251) })
	end, "511: Metadata attribute size exceeds 250 limit.")
	raises(function()
		options:SetMetadata({ a = string.rep("v", 200), b = string.rep("v", 200) })
	end, "511: Metadata attribute size exceeds 300 limit.")
	play(world, function()
		raises(function()
			data(world):GetDataStore("a"):SetAsync("k", 1, { "twelve" })
		end, "513: Attribute userId format is invalid.")
	end)
end

tests["IncrementAsync adds integers"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetDataStore("Coins")
		same(store:IncrementAsync("k"), 1)
		same(store:IncrementAsync("k", 5), 6)
		same(store:IncrementAsync("k", -2, { 12 }), 4)
		local _, info = store:GetAsync("k")
		list(info:GetUserIds(), "12")
		raises(function()
			store:IncrementAsync("k", 0.5)
		end, "integers only")
		store:SetAsync("text", "x")
		raises(function()
			store:IncrementAsync("text")
		end, "whose value is an integer")
	end)
end

tests["RemoveAsync gives what was there, and its versions stay"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetDataStore("Coins")
		local id = store:SetAsync("k", 7)
		local value, info = store:RemoveAsync("k")
		same(value, 7)
		same(info.Version, id)
		same(store:GetAsync("k"), nil)
		same(select("#", store:RemoveAsync("k")), 2)
		same((store:RemoveAsync("k")), nil)
		same((store:GetVersionAsync("k", id)), 7)
		store:UpdateAsync("k", function(old)
			same(old, nil)
			return 8
		end)
		same(store:GetAsync("k"), 8)
	end)
end

tests["the first write of an hour keeps what was before"] = function()
	local world = help.world()
	play(world, function()
		local store, task = data(world):GetDataStore("Coins"), world.env.task
		store:SetAsync("k", 1)
		local second = store:SetAsync("k", 2)
		task.wait(3600)
		store:SetAsync("k", 3)
		local pages = store:ListVersionsAsync("k")
		same(pages.IsFinished, true)
		local all = pages:GetCurrentPage()
		same(#all, 2)
		same(all[1].Version, second)
		same(all[1].IsDeleted, false)
		same((store:GetVersionAsync("k", all[1].Version)), 2)
		same((store:GetVersionAtTimeAsync("k", all[2].CreatedTime - 1)), 2)
		same((store:GetVersionAtTimeAsync("k", all[2].CreatedTime)), 3)
		same((store:GetVersionAtTimeAsync("k", 1)), nil)
		raises(function()
			store:GetVersionAtTimeAsync("k", 0)
		end, "greater than zero")
		raises(function()
			store:GetVersionAtTimeAsync("k", (world.env.os.time() + 700) * 1000)
		end, "ten minutes in the future")
		store:RemoveAsync("k")
		local down = store:ListVersionsAsync("k", world.env.Enum.SortDirection.Descending, nil, nil, 2)
		same(down.IsFinished, false)
		same(down:GetCurrentPage()[1].IsDeleted, true)
		down:AdvanceToNextPageAsync()
		same(down.IsFinished, true)
		same(#down:GetCurrentPage(), 1)
		raises(function()
			down:AdvanceToNextPageAsync()
		end, "No pages to advance to")
	end, 5000)
end

tests["a version goes 30 days after another took its place"] = function()
	local world = help.world()
	play(world, function()
		local store, task = data(world):GetDataStore("Coins"), world.env.task
		local first = store:SetAsync("k", 1)
		task.wait(40 * 86400)
		same((store:GetVersionAsync("k", first)), 1)
		store:SetAsync("k", 2)
		task.wait(29 * 86400)
		same((store:GetVersionAsync("k", first)), 1)
		task.wait(2 * 86400)
		same((store:GetVersionAsync("k", first)), nil)
		same(store:GetAsync("k"), 2)
	end, 1e7)
end

tests["scopes are part of a key"] = function()
	local world = help.world()
	play(world, function()
		local service = data(world)
		service:GetDataStore("a"):SetAsync("k", 1)
		service:GetDataStore("a", "pets"):SetAsync("k", 2)
		same(service:GetDataStore("a"):GetAsync("k"), 1)
		local options = world.env.Instance.new("DataStoreOptions")
		options.AllScopes = true
		raises(function()
			service:GetDataStore("a", "pets", options)
		end, "must be an empty string")
		local all = service:GetDataStore("a", "", options)
		same(all:GetAsync("pets/k"), 2)
		raises(function()
			all:GetAsync("k")
		end, "scope/key")
		local names = {}
		for _, key in all:ListKeysAsync():GetCurrentPage() do
			table.insert(names, key.KeyName)
		end
		list(names, "global/k pets/k")
	end)
end

tests["keys and stores are listed by what they begin with"] = function()
	local world = help.world()
	play(world, function()
		local service = data(world)
		local store = service:GetDataStore("Coins")
		for _, key in { "b1", "a1", "b2", "b3" } do
			store:SetAsync(key, 1)
		end
		store:RemoveAsync("b2")
		local pages = store:ListKeysAsync("b", 2)
		local function names(): { string }
			local found = {}
			for _, key in pages:GetCurrentPage() do
				table.insert(found, key.KeyName)
			end
			return found
		end
		list(names(), "b1 b2")
		same(pages.IsFinished, false)
		same(#store:ListKeysAsync("b", 2, pages.Cursor):GetCurrentPage(), 1)
		pages:AdvanceToNextPageAsync()
		list(names(), "b3")
		same(pages.Cursor, "")
		pages = store:ListKeysAsync("b", nil, nil, true)
		list(names(), "b1 b3")
		service:GetDataStore("Empty")
		service:GetGlobalDataStore():SetAsync("k", 1)
		local all = service:ListDataStoresAsync():GetCurrentPage()
		same(#all, 1)
		same(all[1].DataStoreName, "Coins")
	end)
end

tests["a server may ask 60 times a minute, and 40 more for each player"] = function()
	local world = help.world()
	local kinds = world.env.Enum.DataStoreRequestType
	play(world, function()
		local service = data(world)
		local store = service:GetDataStore("Coins")
		same(service:GetRequestBudgetForRequestType(kinds.StandardWrite), 60)
		same(service:GetRequestBudgetForRequestType(kinds.OrderedWrite), 30)
		store:UpdateAsync("k", function()
			return 1
		end)
		-- It comes back at one a second.
		same(service:GetRequestBudgetForRequestType(kinds.StandardWrite), 59)
		same(service:GetRequestBudgetForRequestType(kinds.StandardRead), 59)
		same(service:GetRequestBudgetForRequestType(kinds.UpdateAsync), 59)
		store:GetAsync("k")
		same(service:GetRequestBudgetForRequestType(kinds.GetAsync), 59)
		world.env.task.wait(2)
		same(service:GetRequestBudgetForRequestType(kinds.SetIncrementAsync), 60)
	end)
	local other = help.world()
	other.add_player("Ann")
	other.add_player("Bob")
	same(data(other):GetRequestBudgetForRequestType(kinds.StandardRead), 140)
end

tests["those above the limit wait for their turn, and more than 30 are dropped"] = function()
	local world = help.world()
	local store, task = data(world):GetDataStore("Coins"), world.env.task
	local done, dropped = {}, {}
	play(world, function()
		for at = 1, 95 do
			task.spawn(function()
				local ok, why = pcall(store.SetAsync, store, "k" .. at, at)
				if ok then
					table.insert(done, world.env.time())
				else
					table.insert(dropped, why)
				end
			end)
		end
		same(#dropped, 5)
		same(dropped[1], "302: SetAsync request dropped. Request was throttled but queue was full.")
		task.wait(1)
		same(#done, 60)
		task.wait(10)
		same(#done, 70)
		task.wait(30)
		same(#done, 90)
	end)
end

tests["a client has no data stores"] = function()
	local world = help.world(true)
	raises(function()
		data(world):GetDataStore("Coins")
	end, "DataStore can't be accessed from client")
	raises(function()
		data(world):ListDataStoresAsync()
	end, "DataStore can't be accessed from client")
	raises(function()
		memory(world):GetHashMap("Coins")
	end, "MemoryStoreService must be called from a Server.")
end

tests["what is absent says so"] = function()
	local world = help.world()
	local service = data(world)
	raises(function()
		service:SetRateLimitForRequestType()
	end, "DataStoreService:SetRateLimitForRequestType does not exist in bloodmoon test")
	raises(function()
		service:GetDataStore("a"):OnUpdate("k", print)
	end, "OnUpdate does not exist in bloodmoon test")
	raises(function()
		memory(world):GetQueue("a")
	end, "MemoryStoreService:GetQueue does not exist in bloodmoon test")
end

-- Ordered data stores -------------------------------------------------------------------------------------------------------

tests["an ordered store has integers, and gives them in order"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetOrderedDataStore("Ages")
		for name, age in { Mars = 19, Janus = 20, Diana = 18, Venus = 25, Neptune = 62 } do
			store:SetAsync(name, age)
		end
		local value, info = store:GetAsync("Mars")
		same(value, 19)
		same(info, nil)
		local pages = store:GetSortedAsync(false, 3)
		local function names(): { string }
			local found = {}
			for _, entry in pages:GetCurrentPage() do
				table.insert(found, `{entry.key}={entry.value}`)
			end
			return found
		end
		list(names(), "Neptune=62 Venus=25 Janus=20")
		same(pages.IsFinished, false)
		pages:AdvanceToNextPageAsync()
		list(names(), "Mars=19 Diana=18")
		same(pages.IsFinished, true)
		pages = store:GetSortedAsync(true, 10, 19, 25)
		list(names(), "Mars=19 Janus=20 Venus=25")
		same((store:RemoveAsync("Mars")), 19)
		pages = store:GetSortedAsync(true, 10, 19, 25)
		list(names(), "Janus=20 Venus=25")
		same(store:IncrementAsync("Venus", 5), 30)
		same((store:UpdateAsync("Venus", function(old)
			return old + 1
		end)), 31)
		local some = store:BatchGetAsync({ "Venus", "Nobody" })
		same(some.Venus.value, 31)
		same(some.Nobody, nil)
	end)
end

tests["an ordered store refuses the rest"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetOrderedDataStore("Ages")
		raises(function()
			store:SetAsync("k", 1.5)
		end, "103: Can't allow a number that is not an integer in OrderedDataStore.")
		raises(function()
			store:SetAsync("k", "old")
		end, "103: Can't allow string in OrderedDataStore.")
		raises(function()
			store:GetSortedAsync(true, 101)
		end, "106: PageSize must be within a predefined range.")
		raises(function()
			store:GetSortedAsync(true, 0)
		end, "106: PageSize must be within a predefined range.")
		raises(function()
			store:GetSortedAsync(true, 10, 1.5)
		end, "106: MinValue must be an integer.")
		raises(function()
			store:GetSortedAsync(true, 10, 2, 1)
		end, "107: MaxValue must be greater than or equal to MinValue.")
		raises(function()
			data(world):GetDataStore("a"):BatchGetAsync({ "k" })
		end, "only supported on OrderedDataStore")
	end)
end

-- Memory stores -------------------------------------------------------------------------------------------------------------

tests["an item in memory goes by itself"] = function()
	local world = help.world()
	play(world, function()
		local map = memory(world):GetHashMap("Locks")
		same(map, memory(world):GetHashMap("Locks"))
		same(map:SetAsync("a", { owner = 1 }, 10), false)
		same(map:SetAsync("a", { owner = 2 }, 10), true)
		local item = map:GetAsync("a")
		item.owner = 3
		same(map:GetAsync("a").owner, 2)
		world.env.task.wait(10)
		same(map:GetAsync("a"), nil)
		same(map:SetAsync("a", 1, 10), false)
		map:RemoveAsync("a")
		same(map:GetAsync("a"), nil)
	end)
end

tests["an item in memory has limits"] = function()
	local world = help.world()
	play(world, function()
		local map = memory(world):GetHashMap("Locks")
		raises(function()
			map:SetAsync("a", 1, 3888001)
		end, "InvalidExpirationTime")
		raises(function()
			map:SetAsync("a", 1)
		end, "Argument 3 missing or nil")
		raises(function()
			map:SetAsync(string.rep("k", 129), 1, 10)
		end, "InvalidRequest")
		map:SetAsync("a", string.rep("x", 32766), 10)
		raises(function()
			map:SetAsync("a", string.rep("x", 32767), 10)
		end, "ItemValueSizeTooLarge")
		raises(function()
			map:SetAsync("a", print, 10)
		end, "Unable to convert value to json")
	end)
end

tests["an update in memory is done again when another server wrote in between"] = function()
	local a, b = two()
	play(a, function()
		local map, seen = memory(a):GetHashMap("Bids"), {}
		map:SetAsync("k", 1, 60)
		same(
			map:UpdateAsync("k", function(old)
				table.insert(seen, old)
				if #seen == 1 then
					play(b, function()
						memory(b):GetHashMap("Bids"):SetAsync("k", 5, 60)
					end)
				end
				return old + 1
			end, 60),
			6
		)
		list(seen, "1 5")
		same(
			map:UpdateAsync("k", function()
				return nil
			end, 60),
			nil
		)
		same(map:GetAsync("k"), 6)
		same(#map:ListItemsAsync(200):GetCurrentPage(), 1)
	end)
end

-- The example of the documentation.
tests["a sorted map has numbers first, then texts, then those without a sort key"] = function()
	local world = help.world()
	play(world, function()
		local map, up = memory(world):GetSortedMap("Scores"), world.env.Enum.SortDirection
		map:SetAsync("player0", 0, 60)
		map:SetAsync("player5", 0, 60, 10)
		map:SetAsync("player4", 0, 60, 10)
		map:SetAsync("player6", 0, 60, "someString")
		map:SetAsync("player1", 0, 60, -1)
		map:SetAsync("player2", 0, 60, 3.14)
		local function names(...: any): { string }
			local found = {}
			for _, item in map:GetRangeAsync(...) do
				table.insert(found, item.key)
			end
			return found
		end
		list(names(up.Ascending, 200), "player1 player2 player4 player5 player6 player0")
		list(names(up.Descending, 2), "player0 player6")
		list(names(up.Ascending, 2, { key = "player2", sortKey = 3.14 }), "player4 player5")
		list(names(up.Ascending, 200, { sortKey = -1 }, { sortKey = 10 }), "player2")
		same(map:GetSizeAsync(), 6)
		local value, sort = map:GetAsync("player2")
		same(value, 0)
		same(sort, 3.14)
		local new, by = map:UpdateAsync("player2", function(old, was)
			return old + 1, was + 1
		end, 60)
		same(new, 1)
		help.near(by, 4.14)
		raises(function()
			map:GetRangeAsync(up.Ascending, 201)
		end, "1 to 200 items")
		raises(function()
			map:SetAsync("a", 1, 60, {})
		end, "Unable to convert sortKey")
	end)
end

-- What a review against the documentation found -------------------------------------------------------------------------

tests["a scope, a name and a key with slashes or line breaks stay apart"] = function()
	local world = help.world()
	play(world, function()
		local service = data(world)
		service:GetDataStore("s", "a"):SetAsync("b/c", 42)
		same(service:GetDataStore("s", "a/b"):GetAsync("c"), nil)
		same(service:GetDataStore("s", "a"):GetAsync("b/c"), 42)
		same(service:GetDataStore("a\nb", "c") == service:GetDataStore("a", "b\nc"), false)
		local options = world.env.Instance.new("DataStoreOptions")
		options.AllScopes = true
		local all = service:GetDataStore("s", "", options)
		same(all:ListKeysAsync():GetCurrentPage()[1].KeyName, "a/b/c")
		raises(function()
			all:SetAsync(string.rep("a", 51) .. "/k", 1)
		end, "The scope given to SetAsync exceeds the 50 character limit")
	end)
end

tests["a version that was written over within its hour is not found by its time"] = function()
	local world = help.world()
	play(world, function()
		local store, wait = data(world):GetDataStore("s"), world.env.task.wait
		store:SetAsync("k", 1)
		local _, first = store:GetAsync("k")
		wait(3000)
		store:SetAsync("k", 2)
		local _, second = store:GetAsync("k")
		wait(10)
		store:SetAsync("k", 3)
		local _, third = store:GetAsync("k")
		same(store:GetVersionAtTimeAsync("k", first.UpdatedTime + 1), 1)
		same(store:GetVersionAtTimeAsync("k", second.UpdatedTime + 1), nil)
		same(store:GetVersionAtTimeAsync("k", third.UpdatedTime + 1), 3)
	end, 40 * 86400)
end

tests["a backup lasts 30 days from the write that took its place"] = function()
	local world = help.world()
	play(world, function()
		local store, wait = data(world):GetDataStore("s"), world.env.task.wait
		local id = store:SetAsync("k", 1)
		wait(3000)
		store:SetAsync("k", 2)
		wait(1200)
		-- In the same hour as 2, so 1 is the backup of both.
		store:SetAsync("k", 3)
		wait(30 * 86400 - 1300)
		same(store:GetVersionAsync("k", id), 1)
		wait(200)
		same(store:GetVersionAsync("k", id), nil)
	end, 40 * 86400)
end

tests["what was removed 30 days ago is gone everywhere"] = function()
	local world = help.world()
	play(world, function()
		local service, wait = data(world), world.env.task.wait
		local store = service:GetDataStore("s")
		store:SetAsync("k", 1)
		local born = service:ListDataStoresAsync():GetCurrentPage()[1].CreatedTime
		store:RemoveAsync("k")
		wait(31 * 86400)
		same(#service:ListDataStoresAsync():GetCurrentPage(), 0)
		store:SetAsync("k", 2)
		local versions = store:ListVersionsAsync("k"):GetCurrentPage()
		same(#versions, 1)
		same(versions[1].IsDeleted, false)
		-- The store itself was never deleted.
		same(service:ListDataStoresAsync():GetCurrentPage()[1].CreatedTime, born)
	end, 40 * 86400)
end

tests["metadata has to be UTF-8, and a value may not be too deep"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetDataStore("s")
		for _, metadata in { { v = "\xff" }, { ["\xff"] = "v" } } do
			raises(function()
				store:UpdateAsync("k", function()
					return 1, {}, metadata
				end)
			end, "513")
		end
		local function nested(depth: number): any
			local value: any = 1
			for _ = 1, depth do
				value = { value }
			end
			return value
		end
		store:SetAsync("k", nested(400))
		raises(function()
			store:SetAsync("k", nested(401))
		end, "more than 400 tables inside each other")
	end)
end

tests["a page of keys can be empty and not the last"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetDataStore("s")
		for at = 1, 512 do
			store:SetAsync(string.format("k%03d", at), 1)
			store:RemoveAsync(string.format("k%03d", at))
		end
		store:SetAsync("z", 1)
		local pages = store:ListKeysAsync("", 50, "", true)
		same(#pages:GetCurrentPage(), 0)
		same(pages.IsFinished, false)
		same(store:ListKeysAsync("", 50, pages.Cursor, true):GetCurrentPage()[1].KeyName, "z")
		pages:AdvanceToNextPageAsync()
		same(pages:GetCurrentPage()[1].KeyName, "z")
		same(pages.IsFinished, true)
	end, 5000)
end

tests["a page of versions can hold more than 512"] = function()
	local world = help.world()
	play(world, function()
		local store = data(world):GetDataStore("s")
		for at = 1, 600 do
			store:SetAsync("k", at)
			world.env.task.wait(3600)
		end
		same(#store:ListVersionsAsync("k", nil, nil, nil, 1024):GetCurrentPage(), 600)
	end, 40 * 86400)
end

tests["a request for a hundred keys is one in the queue"] = function()
	local world = help.world()
	play(world, function()
		local task, store = world.env.task, data(world):GetOrderedDataStore("s")
		local keys, count = {}, 0
		for at = 1, 100 do
			keys[at] = tostring(at)
		end
		task.spawn(function()
			store:BatchGetAsync(keys)
		end)
		for at = 1, 29 do
			task.spawn(function()
				store:GetAsync(`other{at}`)
				count += 1
			end)
		end
		raises(function()
			store:GetAsync("last")
		end, "queue was full")
		task.wait(120)
		same(count, 29)
	end, 300)
end

tests["the budget of OrderedList is told as 0"] = function()
	local world = help.world()
	local kinds = world.env.Enum.DataStoreRequestType
	same(data(world):GetRequestBudgetForRequestType(kinds.OrderedList), 0)
	same(data(world):GetRequestBudgetForRequestType(kinds.StandardRead) > 0, true)
end

return tests
