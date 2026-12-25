-- The host itself, as the command starts it: on small projects in a temporary folder.
-- `LUNE` names the machine when it is not on the PATH, as for the command.
local fs = require("@lune/fs")
local process = require("@lune/process")
local serde = require("@lune/serde")

local help = require("./roblox_world")

local own = string.match(string.gsub(debug.info(1, "s"), '^%[string "(.*)"%]$', "%1"), "^(.*)[/\\]") or "."
local host = (if string.match(own, "^[/%a]:?") and string.sub(own, 1, 1) == "/" then own else `{process.cwd}/{own}`) .. "/../host.luau"

-- Each file of `files` by its path. Answers the events of every spec's file, by its name, from each of `runs` runs.
local function run(files: { [string]: string }, specs: { string }, options: any?): { any }
	local temporary = process.env.TMPDIR or process.env.TEMP or "/tmp"
	local dir = `{temporary}/bloodmoon-host-{math.random(1, 2 ^ 31 - 1)}`
	local tree = {
		["$className"] = "DataModel",
		ReplicatedStorage = {
			["$className"] = "ReplicatedStorage",
			TS = { ["$path"] = "out" },
			include = { ["$path"] = { optional = "include" } },
			packages = { ["$path"] = { optional = "node_modules" } },
		},
	}
	local at = {}
	for i, spec in specs do
		at[i] = `{dir}/{spec}`
	end
	files["default.project.json"] = serde.encode("json", { name = "t", tree = tree })
	files["job.json"] = serde.encode("json", { project = `{dir}/default.project.json`, specs = at, name = options and options.name })
	for path, text in files do
		local folder = string.match(`{dir}/{path}`, "^(.*)/") :: string
		if not fs.isDir(folder) then
			fs.writeDir(folder)
		end
		fs.writeFile(`{dir}/{path}`, text)
	end
	local runs = {}
	for i = 1, options and options.runs or 1 do
		local started, done = pcall(process.exec, process.env.LUNE or "lune", { "run", host, `{dir}/job.json` })
		if not started then
			fs.removeDir(dir)
			error("cannot start lune: put it on the PATH, or name it in LUNE", 0)
		end
		local by_file = {}
		for _, line in string.split(done.stdout, "\n") do
			if line ~= "" then
				local event = serde.decode("json", line)
				local name = string.match(event.file, "([^/]+)%.spec%.luau$") :: string
				by_file[name] = by_file[name] or { tests = {} }
				if event.kind == "test" then
					table.insert(by_file[name].tests, event)
				else
					by_file[name].file = event
				end
			end
		end
		by_file[1] = done.stderr
		runs[i] = by_file
	end
	fs.removeDir(dir)
	return runs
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

-- Reading a file from a thread of the program left it asleep, in one run of some.
tests["twenty runs without a miss"] = function()
	local files, specs = table.clone(JEST), {}
	for i = 1, 10 do
		specs[i] = `out/s{i}.spec.luau`
		files[specs[i]] = TOP .. [[
			local modules = {}
			for _, child in script.Parent.parts:GetChildren() do table.insert(modules, require(child)) end
			jest.it("has all parts", function()
				task.wait(1)
				jest.expect(modules).toHaveLength(10)
			end)
			return nil]]
		files[`out/parts/p{i}.luau`] = `return "{string.rep("x", i * 1000)}"`
	end
	for i, done in run(files, specs, { runs = 20 }) do
		for j = 1, 10 do
			local spec = done[`s{j}`]
			if not (spec and spec.file and #spec.file.failures == 0 and #spec.tests == 1 and spec.tests[1].status == "passed") then
				error(`run {i}, spec {j}: {if spec and spec.file then message(spec) else done[1]}`)
			end
		end
	end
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
	files["out/g.spec.luau"] = "return require(game.ReplicatedStorage.packages['@rbxts']['jest-utils'])"
	local specs = {}
	for i, name in { "a", "b", "c", "d", "e", "gone", "g", "f" } do
		specs[i] = `out/{name}.spec.luau`
	end
	local done = run(files, specs)[1]
	for name, text in
		{
			a = "ReplicatedStorage.TS.broken:2: attempt to index nil with 'x'",
			b = "ReplicatedStorage.TS.b.spec:1: ",
			c = "It waits for",
			d = "there are no tests in this file",
			e = "Your test suite must contain at least one test.",
			gone = "no place for this file",
			g = "a spec can only import @rbxts/jest-globals",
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

tests["a package gets the runtime library from _G, and mocks its promises"] = function()
	local files = table.clone(JEST)
	files["include/RuntimeLib.lua"] = "return { name = 'the library', Promise = require(script.Parent.Promise) }"
	files["include/Promise.lua"] = "return { resolve = function(v) return { resolved = v } end }"
	files["out/data.json"] = '{ "a": [1, 2] }'
	files["out/a.spec.luau"] = "local TS = _G[script]\n" .. TOP .. [[
		jest.it("a", function()
			jest.expect(TS.name).toBe("the library")
			jest.expect(jest.jest.fn().mockResolvedValue(5)()).toEqual({ resolved = 5 })
			jest.expect(require(script.Parent.data)).toEqual({ a = { 1, 2 } })
		end)
		return nil]]
	local done = run(files, { "out/a.spec.luau" })[1]
	help.same(message(done.a), "none")
	help.same(done.a.tests[1].failures[1] and done.a.tests[1].failures[1].message, nil)

	files["include/RuntimeLib.lua"] = nil :: any
	done = run(files, { "out/a.spec.luau" })[1]
	assert(string.find(message(done.a), "there is no include/RuntimeLib.lua", 1, true), message(done.a))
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
	}, { "out/deep/a.spec.luau", "out/deep/init.spec.luau" })[1]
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
	local done = run(files, { "out/a.spec.luau" })[1].a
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
	}, { "out/a.spec.luau" })[1].a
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
		["out/data.json"] = "[1]",
		["out/broken.luau"] = "error('no')",
		["out/unused.luau"] = "return 1",
		["out/a.spec.luau"] = "return function() it('a', function() require(script.Parent.data) end) end",
		["out/b.spec.luau"] = "return require(script.Parent.broken)",
	}
	local done = run(files, { "out/a.spec.luau", "out/b.spec.luau" })[1]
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
	local done = run(files, { "out/a.spec.luau", "out/b.spec.luau" })[1]
	for _, name in { "a", "b" } do
		help.same(message(done[name]), "none")
		help.same(done[name].tests[1].failures[1] and done[name].tests[1].failures[1].message, nil)
	end
end

return tests
