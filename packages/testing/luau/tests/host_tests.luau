-- The host itself, as the command starts it, on small projects that are only in memory.
local json = require("../roblox/json")
local help = require("./roblox_world")

local own = (string.match(host.read("script"), "^(.*)/") or ".") .. "/../host.luau"
local code = host.compile(host.read(own))

-- What the folders of a project are in the game.
local PLACES = { out = "TS", include = "include", node_modules = "packages" }

-- Each file of `files` by its path in the project. What ends in `.text` is a script without a file of its own. Answers the
-- events of every spec's file, by its name, and under `coverage` how often lines ran, by the file. `options`: `dir` is where the project is, `path` changes what the job says of
-- paths, `more` are instances beside those of the files, `code` is what stands first in `tree.code`, and the rest goes into the job.
local function run(files: { [string]: string }, specs: { string }, options: any?): any
	local job = if options then table.clone(options) else {}
	local dir, given = job.dir or "/game", job.path or function(path: string): string
		return path
	end
	local more, texts_before = job.more or {}, job.code or ""
	job.dir, job.path, job.more, job.code = nil, nil, nil, nil
	job.tree, job.specs = given(`{dir}/tree.json`), {}
	for i, spec in specs do
		job.specs[i] = given(`{dir}/{spec}`)
	end

	local storage: any = { name = "ReplicatedStorage", class = "ReplicatedStorage", children = more }
	local tree: any = { has_around = false, code = `{dir}/tree.code`, root = { name = "g", class = "DataModel", children = { storage } } }
	local texts = { job = json.encode(job), [tree.code] = texts_before }
	for path, text in files do
		local parts = string.split(path, "/")
		local file = table.remove(parts) :: string
		parts[1] = PLACES[parts[1]]
		local stem, ending = string.match(file, "^(.*)%.(%a+)$")
		if stem ~= "init" then
			table.insert(parts, stem :: string)
		end
		local at = storage
		for _, name in parts do
			local found = nil
			for _, child in at.children do
				found = if child.name == name then child else found
			end
			if not found then
				found = { name = name, class = "Folder", children = {} }
				table.insert(at.children, found)
			end
			at = found
		end
		at.class, at.source = "ModuleScript", `{dir}/{path}`
		if ending == "text" then
			at.source = { at = #texts[tree.code], size = #text }
			texts[tree.code] ..= text
		else
			texts[at.source] = text
		end
		tree.has_around = tree.has_around or stem == "init.spec"
		tree.runtime = tree.runtime or (if stem == "RuntimeLib" then at.source else nil)
	end
	texts[job.tree] = json.encode(tree)

	local told = {}
	local env: any = setmetatable({
		host = setmetatable({
			read = function(path: string): string?
				return texts[path]
			end,
			tell = function(text: string)
				table.insert(told, text)
			end,
		}, { __index = host }),
		require = function(name: string): any
			return require("../" .. string.match(name, "^%./(.*)") :: string)
		end,
	}, { __index = _G })
	assert(host.load(code, "@" .. own, env))()

	local by_file: any = { coverage = {} }
	for _, line in string.split(table.concat(told), "\n") do
		if line ~= "" then
			local event = json.decode(line)
			if event.kind == "coverage" then
				local lines = {}
				for _, pair in event.lines do
					lines[pair[1]] = pair[2]
				end
				by_file.coverage[event.file] = lines
				continue
			end
			local name = string.match(event.file, "([^/\\]+)%.spec%.luau$") :: string
			by_file[name] = by_file[name] or { tests = {} }
			if event.kind == "test" then
				table.insert(by_file[name].tests, event)
			else
				by_file[name].file = event
			end
		end
	end
	return by_file
end

local function message(done: any): string
	return if done.file.failures[1] then done.file.failures[1].message else "none"
end

local JEST = {
	["node_modules/@rbxts/jest-globals/src/init.lua"] = "error('the real one was loaded')",
	["node_modules/@rbxts/jest-utils/init.lua"] = "return {}",
}
local TOP = "local jest = require(game.ReplicatedStorage.packages['@rbxts']['jest-globals'].src)\n"

local tests = {}

tests["a spec sees what the project says of its instances"] = function()
	local files = table.clone(JEST)
	files["out/a.spec.luau"] = TOP .. [[
jest.it("reads", function()
	local text, part = game.ReplicatedStorage.text, game.ReplicatedStorage.part
	jest.expect(text.Value).toBe("a long text")
	jest.expect(part.Size).toEqual(Vector3.new(4, 1, 2))
end)
jest.it("raises", function()
	print(game.ReplicatedStorage.part.TextureContent)
end)
return nil]]
	local done = run(files, { "out/a.spec.luau" }, {
		code = "a long text",
		more = {
			{ name = "text", class = "StringValue", properties = { Value = { String = { at = 0, size = 11 } } } },
			{
				name = "part",
				class = "MeshPart",
				properties = {
					Size = { Vector3 = { 4, 1, 2 } },
					TextureContent = { Content = "None" },
				},
			},
		},
	}).a
	help.same(message(done), "none")
	help.same(#done.tests[1].failures, 0)
	help.raises(function()
		error(done.tests[2].failures[1].message, 0)
	end, "The value of MeshPart.TextureContent does not exist in bloodmoon test")
end

tests["a spec that does not load does not hide the others"] = function()
	local files = table.clone(JEST)
	files["out/broken.luau"] = "local t = nil\nreturn t.x"
	files["out/a.spec.luau"] = "return require(script.Parent.broken)"
	files["out/b.spec.luau"] = "local x = = 5"
	files["out/c.spec.luau"] = "game:GetService('ReplicatedStorage'):WaitForChild('Nothing')"
	files["out/d.spec.luau"] = "return {}"
	files["out/e.spec.luau"] = TOP .. "return nil"
	files["out/f.spec.luau"] = [[return function()
		it("works", function()
			print("hello")
			local run = game:GetService("RunService")
			expect(run:IsServer() and run:IsClient() and not run:IsRunning()).to.equal(true)
		end)
	end]]
	files["out/h.spec.luau"] = "return { default = { new = print, ['lunit:method:test'] = {} } }"
	files["out/g.spec.luau"] = "return require(game.ReplicatedStorage.packages['@rbxts']['jest-utils'])"
	local specs = {}
	for i, name in { "a", "b", "c", "d", "e", "gone", "g", "h", "f" } do
		specs[i] = `out/{name}.spec.luau`
	end
	local done = run(files, specs)
	for name, text in
		{
			a = "ReplicatedStorage.TS.broken:2: attempt to index nil with 'x'",
			b = "ReplicatedStorage.TS.b.spec:1: ",
			c = "It waits for",
			d = "there are no tests in this file",
			e = "Your test suite must contain at least one test.",
			gone = "no place for this file",
			g = "a spec can only import @rbxts/jest-globals",
			h = "Write `export = NAME;`",
		}
	do
		if not string.find(message(done[name]), text, 1, true) then
			error(`{name}: expected "{text}", got "{message(done[name])}"`)
		end
	end
	assert(string.find(done.a.file.failures[1].trace, "ReplicatedStorage.TS.broken:2", 1, true), "the trace is not that of the cause")
	help.same(done.f.tests[1].status, "passed")
	help.same(done.f.tests[1].output[1].text, "hello")
end

-- What the decorators of `@rbxts/lunit` leave on a class, in version 4 and in version 3.
local LUNIT = {
	four = [[
		local function method(name, options)
			C["lunit:method:test"] = C["lunit:method:test"] or {}
			options.isTest, options.lifecycles = options.hook == nil, { options.hook }
			C["lunit:method:test"][name] = { name = name, options = options }
		end
		C["lunit:class"] = { displayName = "sums", tags = { "Roblox" } }
	]],
	three = [[
		local function method(name, options)
			C["lmunit:testList"] = C["lmunit:testList"] or {}
			C["lmunit:annotations"] = C["lmunit:annotations"] or {}
			if options.hook then
				C["lmunit:annotations"][options.hook] = { C[name] }
			else
				options.isATest = true
				C["lmunit:testList"][name] = { name = name, options = options }
			end
		end
		C["lmunit:classMetadata"] = { displayName = "sums" }
	]],
}
local CLASS = [[
local log = {}
local C = setmetatable({}, { __tostring = function() return "C" end })
C.__index = C
function C.new() return setmetatable({ count = 0 }, C) end
function C:start() self.count += 1; table.insert(log, "start") end
function C:stop() table.insert(log, "stop") end
function C:zebra() assert(self.count == 1); return 5 end
function C:apple() error("no apple") end
function C:adds(a, b, sum, more) assert(a + b == sum and more == nil, "wrong sum") end
function C:throws() error("as it should") end
function C:off() error("ran") end
function C:last() print(table.concat(log, " ")) end
]]
local MARKS = [[
method("start", { hook = "BeforeEach" })
method("stop", { hook = "AfterEach" })
method("last", { order = 10000 })
method("off", { disabled = { value = true } })
method("throws", { negated = true })
method("adds", { cases = { { 1, 2, 3 }, { 2, 2, 5 } } })
method("apple", { displayName = "has an apple" })
method("zebra", { tags = { "Lune" } })
return C]]

tests["a class of lunit gives its tests, in the order they are written in"] = function()
	for version, how in LUNIT do
		local done = run({ ["out/a.spec.luau"] = CLASS .. how .. MARKS }, { "out/a.spec.luau" }).a
		help.same(message(done), "none")
		local lines = {}
		for _, test in done.tests do
			table.insert(lines, `{table.concat(test.path, " > ")}: {test.status}`)
		end
		help.same(
			table.concat(lines, "\n"),
			table.concat({
				"sums > zebra: passed",
				"sums > has an apple: failed",
				"sums > adds (1, 2, 3): passed",
				"sums > adds (2, 2, 5): failed",
				"sums > throws: passed",
				"sums > off: skipped",
				"sums > last: passed",
			}, "\n")
		)
		assert(string.find(done.tests[2].failures[1].message, "no apple", 1, true), version)
		-- The method stands there, and not where `lunit.luau` declares it.
		assert(string.find(done.tests[2].at or done.tests[2].trace, "ReplicatedStorage.TS.a.spec:8", 1, true), version)
		help.same(done.tests[7].output[1].text, "start stop start stop start stop start stop start stop start")
	end
end

tests["a package gets the runtime library from _G, and mocks its promises"] = function()
	local files = table.clone(JEST)
	files["include/RuntimeLib.lua"] = "return { name = 'the library', Promise = require(script.Parent.Promise) }"
	files["include/Promise.lua"] = "return { resolve = function(v) return { resolved = v } end }"
	files["out/data.text"] = "return { a = { 1, 2 } }"
	files["out/a.spec.luau"] = "local TS = _G[script]\n" .. TOP .. [[
		jest.it("a", function()
			jest.expect(TS.name).toBe("the library")
			jest.expect(jest.jest.fn().mockResolvedValue(5)()).toEqual({ resolved = 5 })
			jest.expect(require(script.Parent.data)).toEqual({ a = { 1, 2 } })
		end)
		return nil]]
	local done = run(files, { "out/a.spec.luau" })
	help.same(message(done.a), "none")
	help.same(done.a.tests[1].failures[1] and done.a.tests[1].failures[1].message, nil)

	files["include/RuntimeLib.lua"] = nil :: any
	done = run(files, { "out/a.spec.luau" })
	assert(string.find(message(done.a), "there is no include/RuntimeLib.lua", 1, true), message(done.a))
end

tests["lines are counted over all specs, also of what none loads"] = function()
	local files = {
		["out/adds.luau"] = "local count = 0\nreturn function(n)\n\tif n > 5 then\n\t\tcount = 0\n\tend\n\tcount += n\n\treturn count\nend",
		["out/main.luau"] = "print('starts')\nlocal a = 1\nerror(a)",
		["out/other.luau"] = "return 1",
		["out/a.spec.luau"] = "local add = require(script.Parent.adds)\nreturn function() it('a', function() add(1) add(2) end) end",
		["out/b.spec.luau"] = "local add = require(script.Parent.adds)\nreturn function() it('b', function() add(3) error('no') end) end",
	}
	local specs = { "out/a.spec.luau", "out/b.spec.luau" }
	local done = run(files, specs, { coverage = { "/game/out/adds.luau", "/game/out/main.luau" } })
	help.same(done.a.tests[1].status, "passed")
	help.same(done.b.tests[1].status, "failed")
	local adds, main = done.coverage["/game/out/adds.luau"], done.coverage["/game/out/main.luau"]
	for line, wanted in { 2, 2, 3, 0, false, 3, 3 } do
		help.same(adds[line] or false, wanted)
	end
	-- Compiled, and not run.
	for line = 1, 3 do
		help.same(main[line], 0)
	end
	help.same(done.coverage["/game/out/other.luau"], nil)
	help.same(next(run(files, specs).coverage), nil)
end

tests["TestEZ: an init.spec is around all specs of its folder"] = function()
	local function hooks(name: string): string
		return `return function() beforeEach(function(context) print("{name}") end) it("of {name}", function() end) end`
	end
	local done = run({
		["out/init.spec.luau"] = "_G.is_set = true " .. hooks("outer"),
		["out/deep/init.spec.luau"] = hooks("inner"),
		["out/deep/a.spec.luau"] = [[local is_set = _G.is_set
			return function() it("a", function() expect(is_set).to.equal(true) end) end]],
	}, { "out/deep/a.spec.luau", "out/deep/init.spec.luau" })
	for name, wanted in { a = "a", init = "of inner" } do
		help.same(message(done[name]), "none")
		help.same(#done[name].tests, 1)
		local test = done[name].tests[1]
		help.same(test.path[1], wanted)
		help.same(test.status, "passed")
		help.same(test.output[1].text, "outer")
		help.same(test.output[2].text, "inner")
	end
end

tests["a module can be required by its path"] = function()
	local files = table.clone(JEST)
	files["out/a/init.luau"] = 'local b = require("@self/b")\nreturn { b = b, c = require("./c") }'
	files["out/a/b.luau"] = 'return "b of a"'
	files["out/c.luau"] = 'return { twice = require("./a/b") }'
	files["out/a.spec.luau"] = TOP .. [[
local a = require(game.ReplicatedStorage.TS.a)
jest.it("finds them", function()
	jest.expect(a).toEqual({ b = "b of a", c = { twice = "b of a" } })
end)
return nil]]
	files["out/b.spec.luau"] = 'local a = require("./gone")\nreturn nil'
	local done = run(files, { "out/a.spec.luau", "out/b.spec.luau" })
	help.same(#done.a.file.failures, 0)
	help.same(done.a.tests[1].status, "passed")
	assert(string.find(message(done.b), 'cannot require "./gone": there is no "gone"', 1, true), message(done.b))
end

tests["modules, time and globals can be mocked"] = function()
	local files = table.clone(JEST)
	files["out/dice.luau"] = "return { roll = function() return math.random(6) end }"
	files["out/game.luau"] = [[local dice = require(script.Parent.dice)
		local wait = task.wait
		return function() print("rolling") wait(4) return dice.roll() end]]
	files["out/a.spec.luau"] = TOP .. [[
		local jest, it, expect = jest.jest, jest.it, jest.expect
		it("mocks a module", function()
			expect(jest.mock("./dice", function() return { roll = function() return 7 end } end).useFakeTimers()).toBe(jest)
			local spy = jest.spyOn(jest.globalEnv, "print")
			spy.mockImplementation(function() end)
			local play, got = require(script.Parent.game), nil
			task.spawn(function() got = play() end)
			jest.advanceTimersByTime(3999)
			expect(got).toBe(nil)
			jest.advanceTimersByTime(1)
			expect(got).toBe(7)
			expect(spy).toHaveBeenCalledWith("rolling")
			jest.useRealTimers()
			jest.restoreAllMocks()
		end)
		it("and has the real one again", function()
			jest.unmock(script.Parent.dice).resetModules()
			jest.spyOn(jest.globalEnv.math, "random").mockReturnValue(3)
			expect(require(script.Parent.game)()).toBe(3)
		end)
		it("waits for a timer that nobody runs", function()
			jest.useFakeTimers()
			task.wait(1)
		end)
		return nil]]
	local done = run(files, { "out/a.spec.luau" }).a
	help.same(message(done), "none")
	for i = 1, 2 do
		help.same(done.tests[i].failures[1] and done.tests[i].failures[1].message, nil)
	end
	help.same(#done.tests[1].output, 0)
	assert(string.find(done.tests[3].failures[1].message, "1 fake timer", 1, true), done.tests[3].failures[1].message)
end

tests["a spec sees the date of today, and time that starts anew"] = function()
	local began = os.time()
	local done = run({
		["out/a.spec.luau"] = [[return function() it("a", function()
			print(os.time())
			print(DateTime.now().UnixTimestamp)
			print(math.floor(tick()))
			print(os.clock() < 10001)
		end) end]],
	}, { "out/a.spec.luau" }).a
	help.same(message(done), "none")
	local output = done.tests[1].output
	for i = 1, 3 do
		local seconds = tonumber(output[i].text) :: number
		assert(seconds >= began and seconds <= os.time() + 1, `{i}: {seconds} is not now, {began}`)
	end
	help.same(output[4].text, "true")
end

-- `--watch` runs a spec again when one of these files has changed.
tests["a spec names the files it has loaded, and no others"] = function()
	local files = {
		["out/data.luau"] = "return require(script.Parent.inner)",
		["out/inner.text"] = "return 1",
		["out/broken.luau"] = "error('no')",
		["out/unused.luau"] = "return 1",
		["out/a.spec.luau"] = "return function() it('a', function() require(script.Parent.data) end) end",
		["out/b.spec.luau"] = "return require(script.Parent.broken)",
	}
	local done = run(files, { "out/a.spec.luau", "out/b.spec.luau" })
	for name, wanted in { a = "TS.a.spec TS.data", b = "TS.b.spec TS.broken" } do
		local names = {}
		for module, file in done[name].file.names do
			local place = string.match(module, "^ReplicatedStorage%.(.*)$") :: string
			table.insert(names, place)
			assert(string.find(file, string.sub(place, 4), 1, true), file)
		end
		table.sort(names)
		help.list(names, wanted)
	end
end

tests["what one spec changes is not there for the next"] = function()
	local files = {}
	for _, name in { "a", "b" } do
		files[`out/{name}.spec.luau`] = [[return function()
			it("is new", function()
				expect(_G.left).to.equal(nil)
				expect(require(script.Parent.shared).left).to.equal(nil)
				expect(workspace:FindFirstChild("left")).to.equal(nil)
				_G.left, require(script.Parent.shared).left = 1, 1
				Instance.new("Folder", workspace).Name = "left"
				expect(function() string.left = 1 end).to.throw("readonly")
			end)
		end]]
	end
	files["out/shared.luau"] = "return {}"
	local done = run(files, { "out/a.spec.luau", "out/b.spec.luau" })
	for _, name in { "a", "b" } do
		help.same(message(done[name]), "none")
		help.same(done[name].tests[1].failures[1] and done[name].tests[1].failures[1].message, nil)
	end
end

-- A loop that never ends is stopped with its test, also within `pcall`, another thread or a sort.
tests["a test that never waits fails with its line, and the others go on"] = function()
	local done = run({
		["out/a.spec.luau"] = [[return function()
			it("hangs", function()
				while true do end
			end)
			it("hangs where nothing is thrown", function()
				pcall(function()
					while true do pcall(function() end) end
				end)
			end)
			it("hangs in a thread", function()
				task.spawn(function()
					while true do end
				end)
			end)
			it("hangs after a wait", function()
				task.wait(1)
				table.sort({ 1, 2, 3 }, function(a, b) while true do end return a < b end)
			end)
			it("is well", function()
				task.wait(2)
				expect(1).to.equal(1)
			end)
		end]],
		["out/b.spec.luau"] = "\nwhile true do end",
		["out/c.spec.luau"] = "return function() it('is well', function() end) end",
	}, { "out/a.spec.luau", "out/b.spec.luau", "out/c.spec.luau" }, { pause = 0.05 })
	for i, line in { 3, 7, 12, 17 } do
		local failures = done.a.tests[i].failures
		help.same(#failures, 1)
		assert(string.find(failures[1].message, "without a wait", 1, true), failures[1].message)
		assert(string.find(failures[1].trace, `TS.a.spec:{line}`, 1, true), failures[1].trace)
	end
	help.same(done.a.tests[5].status, "passed")
	help.same(message(done.a), "none")
	assert(string.find(message(done.b), "without a wait", 1, true), message(done.b))
	assert(string.find(done.b.file.failures[1].trace, "TS.b.spec:2", 1, true), done.b.file.failures[1].trace)
	help.same(done.c.tests[1].status, "passed")
end

tests["a script without a file is named by its place in the game"] = function()
	local done = run({
		["node_modules/lib/part.text"] = "local t = nil\nreturn t.x",
		["out/a.spec.luau"] = "return require(game.ReplicatedStorage.packages.lib.part)",
	}, { "out/a.spec.luau" })
	local place = "ReplicatedStorage.packages.lib.part:2"
	help.same(message(done.a), `{place}: attempt to index nil with 'x'`)
	assert(string.find(done.a.file.failures[1].trace, place, 1, true), done.a.file.failures[1].trace)
end

tests["paths of Windows"] = function()
	local done = run({
		["out/a.luau"] = "return 5",
		["out/a.spec.luau"] = "return function() it('a', function() expect(require(script.Parent.a)).to.equal(5) end) end",
	}, { "out/a.spec.luau" }, {
		dir = "C:/Users/Zoé/a b",
		path = function(path: string): string
			return (string.gsub(path, "/", "\\"))
		end,
	})
	help.same(message(done.a), "none")
	help.same(done.a.tests[1].failures[1] and done.a.tests[1].failures[1].message, nil)
	help.same(done.a.file.file, "C:\\Users\\Zoé\\a b\\out\\a.spec.luau")
end

tests["what is printed can be no text"] = function()
	local done = run({
		["out/a.spec.luau"] = [[return function() it("a", function() print("\255é\0") end) end]],
	}, { "out/a.spec.luau" })
	help.same(done.a.tests[1].output[1].text, "???\0")
end

tests["each spec runs as its own side"] = function()
	local files = {}
	for _, name in { "both", "server", "client", "asked" } do
		files[`out/{name}.spec.luau`] = [[return function()
			it("side", function()
				local run = game:GetService("RunService")
				print(run:IsServer(), run:IsClient())
				game:GetService("DataStoreService"):GetDataStore("a")
			end)
		end]]
	end
	local done = run(files, { "out/both.spec.luau", "out/server.spec.luau", "out/client.spec.luau", "out/asked.spec.luau" }, {
		sides = {
			["/game/out/server.spec.luau"] = { side = "server", service = "ServerStorage", is_asked = false },
			["/game/out/client.spec.luau"] = { side = "client", service = "StarterPlayer", is_asked = false },
			["/game/out/asked.spec.luau"] = { side = "client", service = "ReplicatedStorage", is_asked = true },
		},
	})
	for name, sides in { both = "true true", server = "true false", client = "false true", asked = "false true" } do
		help.same(done[name].tests[1].output[1].text, sides)
	end
	help.same(#done.both.tests[1].failures + #done.server.tests[1].failures, 0)
	local why = "DataStore can't be accessed from client\nThis spec runs as a player, as "
	help.same(
		done.client.tests[1].failures[1].message,
		why .. "its file ends up in StarterPlayer. If it tests both sides, write `// @test-side both` in its first line."
	)
	help.same(
		done.asked.tests[1].failures[1].message,
		why .. "`// @test-side client` in its first lines asks. For a test of both sides, write `both` there."
	)
end

tests["a spec gets players, who leave after each test"] = function()
	local files = table.clone(JEST)
	files["include/bloodmoon/testing.luau"] = "error('the file of the game was loaded')"
	files["out/a.spec.luau"] = TOP
		.. [[
local testing = require(game.ReplicatedStorage.include.bloodmoon.testing)
local Players = game:GetService("Players")
local function names()
	local list = {}
	for _, player in Players:GetPlayers() do
		table.insert(list, player.Name)
	end
	return table.concat(list, " ")
end
jest.beforeAll(function()
	testing.addPlayer("Stays")
end)
jest.it("lets one join", function()
	testing.addPlayer("Anna")
	print(names())
end)
jest.it("begins without them", function()
	print(names())
	testing.asPlayer(Players.Stays, function()
		jest.expect(Players.LocalPlayer.Name).toBe("Somebody")
	end)
end)
jest.it("hears of what goes wrong when they leave", function()
	Players.PlayerRemoving:Connect(function()
		task.wait(0.1)
		error("not saved", 0)
	end)
	testing.addPlayer("Bob")
end)
return nil]]
	local done = run(files, { "out/a.spec.luau" }).a
	help.same(message(done), "none")
	help.same(done.tests[1].output[1].text, "Stays Anna")
	help.same(#done.tests[1].failures, 0)
	help.same(done.tests[2].output[1].text, "Stays")
	assert(string.find(done.tests[2].failures[1].message, "Somebody", 1, true), done.tests[2].failures[1].message)
	assert(string.find(done.tests[2].failures[1].trace, "a.spec:%d+"), done.tests[2].failures[1].trace)
	help.same(done.tests[3].failures[1].message, "not saved")
end

tests["utf8.graphemes works in a spec, and the normalizations are absent"] = function()
	local files = table.clone(JEST)
	files["out/a.spec.luau"] = TOP .. [[
jest.it("cuts", function()
	local found = {}
	for first, last in utf8.graphemes("e\u{301}\u{1F1E9}\u{1F1EA}x") do
		table.insert(found, first .. "-" .. last)
	end
	print(table.concat(found, " "))
end)
jest.it("needs a text", function()
	utf8.graphemes()
end)
jest.it("is told of a wrong place", function()
	utf8.graphemes("abc", 0)
end)
jest.it("does not know the normal forms", function()
	utf8.nfcnormalize("a")
end)
return nil]]
	local done = run(files, { "out/a.spec.luau" }).a
	help.same(message(done), "none")
	help.same(done.tests[1].failures[1], nil)
	help.same(done.tests[1].output[1].text, "1-3 4-11 12-12")
	for at, wanted in
		{
			[2] = "missing argument #1 to 'graphemes' (string expected)",
			[3] = "invalid argument #2 to 'graphemes' (initial position out of string)",
			[4] = "utf8.nfcnormalize does not exist in bloodmoon test",
		}
	do
		assert(string.find(done.tests[at].failures[1].message, wanted, 1, true), done.tests[at].failures[1].message)
		-- The place is the spec's own line.
		assert(string.find(done.tests[at].failures[1].message, "a.spec:%d+: "), done.tests[at].failures[1].message)
	end
end

return tests
